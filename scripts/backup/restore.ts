// Loads a backup made by backup.ts into a database.
//
// Usage: npm run db:restore -- <backup file> [--replace] [--production]
//
// The target is RESTORE_DATABASE_URL if set, otherwise DATABASE_URL (in .env, the local
// database). Safety checks, in order:
// - a target that isn't on this computer needs --production;
// - the target must have exactly the migrations the backup was taken with (run
//   `npx prisma migrate deploy` on it first, or restore with the code of that time);
// - a target that already has data needs --replace, which empties every table first
//   (sessions too, so everyone signs in again).
// Everything runs in one transaction: the rows are read back and compared with the backup
// before it commits, and any error leaves the target as it was.
//
// To restore production after data loss: make sure the site runs the same migrations as the
// backup, then run, in PowerShell,
//   $env:RESTORE_DATABASE_URL = "<the Supabase session-pooler URL>"
//   npm run db:restore -- backups\<file> --replace --production
//   Remove-Item Env:RESTORE_DATABASE_URL

import "dotenv/config";
import fs from "node:fs";
import zlib from "node:zlib";
import {
  appliedMigrations,
  chunk,
  connect,
  isLocalHost,
  listReferences,
  listTables,
  migrationDifference,
  orderTables,
  parseBackup,
  quoteIdent,
  readRows,
  sameRows,
} from "./lib";

const BATCH = 500;

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

async function main() {
  const args = process.argv.slice(2);
  const replace = args.includes("--replace");
  const production = args.includes("--production");
  const unknown = args.filter((a) => a.startsWith("--") && a !== "--replace" && a !== "--production");
  const files = args.filter((a) => !a.startsWith("--"));
  if (unknown.length) fail(`Unknown option: ${unknown.join(", ")}`);
  if (files.length !== 1) fail("Usage: npm run db:restore -- <backup file> [--replace] [--production]");

  const url = process.env.RESTORE_DATABASE_URL ?? process.env.DATABASE_URL;
  if (!url) fail("Set DATABASE_URL (or RESTORE_DATABASE_URL) to the database to restore into.");
  const host = new URL(url).hostname;
  if (!isLocalHost(host) && !production) {
    fail(`The target, ${host}, is not on this computer. Add --production if you mean to restore into it.`);
  }

  let text: string;
  try {
    text = zlib.gunzipSync(fs.readFileSync(files[0])).toString("utf8");
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    fail(code === "ENOENT" ? `There is no file ${files[0]}.` : `${files[0]} is not a backup (backups are .json.gz files).`);
  }
  const backup = parseBackup(JSON.parse(text));
  const total = backup.tables.reduce((n, t) => n + t.rows.length, 0);
  console.log(`Backup of ${backup.source} taken ${backup.createdAt}: ${total} rows in ${backup.tables.length} tables.`);
  console.log(`Restoring into ${host}…`);

  const client = await connect(url);
  try {
    const diff = migrationDifference(backup.migrations, await appliedMigrations(client));
    if (diff.missingFromTarget.length || diff.notInBackup.length) {
      const lines = [
        ...diff.missingFromTarget.map((m) => `  only in the backup: ${m}`),
        ...diff.notInBackup.map((m) => `  only in the target: ${m}`),
      ];
      fail(`The target's schema doesn't match the backup's:\n${lines.join("\n")}`);
    }

    const targetTables = await listTables(client);
    const missing = backup.tables.map((t) => t.name).filter((t) => !targetTables.includes(t));
    if (missing.length) fail(`The target has no table named ${missing.join(", ")}.`);

    if (!replace) {
      const withData: string[] = [];
      for (const t of backup.tables) {
        const { rows } = await client.query(`SELECT 1 FROM ${quoteIdent(t.name)} LIMIT 1`);
        if (rows.length) withData.push(t.name);
      }
      if (withData.length) {
        fail(`The target already has data (in ${withData.join(", ")}). Add --replace to empty it first.`);
      }
    }

    const order = orderTables(
      backup.tables.map((t) => t.name),
      await listReferences(client),
    );
    const byName = new Map(backup.tables.map((t) => [t.name, t.rows]));

    await client.query("BEGIN");
    try {
      if (replace) await client.query(`TRUNCATE ${targetTables.map(quoteIdent).join(", ")}`);
      for (const name of order) {
        for (const rows of chunk(byName.get(name)!, BATCH)) {
          await client.query(
            `INSERT INTO ${quoteIdent(name)} SELECT * FROM json_populate_recordset(NULL::${quoteIdent(name)}, $1::json)`,
            [JSON.stringify(rows)],
          );
        }
      }
      for (const name of order) {
        if (!sameRows(await readRows(client, name), byName.get(name)!)) {
          throw new Error(`The rows read back from ${name} don't match the backup.`);
        }
      }
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    }
  } finally {
    await client.end();
  }

  for (const t of backup.tables) console.log(`  ${t.name.padEnd(14)} ${String(t.rows.length).padStart(6)} rows`);
  console.log(`\nRestored and checked ${total} rows. Everyone signs in again (sessions aren't backed up).`);
}

main().catch((error) => {
  console.error(`Restore failed, nothing was changed: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
});
