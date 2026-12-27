// Saves a copy of a LISAN database to a compressed JSON file.
//
// Usage: npm run db:backup [-- <folder>]        (default folder: backups/, git-ignored)
//
// It reads BACKUP_DATABASE_URL, which in .env holds the production (Supabase) session-pooler
// URL, the same one as DIRECT_URL. Only this script reads that variable, so it can stay set
// while the app and the tests use the local database.
//
// Everything is read in one read-only transaction, so the copy is consistent even while
// students are using the site. Sessions, reset tokens and rate-limit counters are left out
// (see SKIPPED_TABLES). The file holds learners' names, emails and password hashes: keep it
// private, and out of git and shared folders.
//
// To restore a backup, see restore.ts.

import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import {
  BACKUP_FORMAT,
  BACKUP_VERSION,
  SKIPPED_TABLES,
  type Backup,
  appliedMigrations,
  backupFileName,
  connect,
  listReferences,
  listTables,
  orderTables,
  readRows,
} from "./lib";

async function main() {
  const url = process.env.BACKUP_DATABASE_URL;
  if (!url) {
    console.error(
      "Set BACKUP_DATABASE_URL in .env to the database to back up: for production, the Supabase\n" +
        "session-pooler URL (port 5432), the same value as DIRECT_URL.",
    );
    process.exit(1);
  }
  const host = new URL(url).hostname;
  const folder = path.resolve(process.argv[2] ?? "backups");

  console.log(`Backing up the database at ${host}…`);
  const started = Date.now();
  const client = await connect(url);
  let backup: Backup;
  try {
    await client.query("BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY");
    const migrations = await appliedMigrations(client);
    const names = (await listTables(client)).filter((t) => !SKIPPED_TABLES.includes(t));
    const ordered = orderTables(names, await listReferences(client));
    const tables = [];
    for (const name of ordered) tables.push({ name, rows: await readRows(client, name) });
    await client.query("COMMIT");
    backup = {
      format: BACKUP_FORMAT,
      version: BACKUP_VERSION,
      createdAt: new Date().toISOString(),
      source: host,
      migrations,
      tables,
    };
  } finally {
    await client.end();
  }

  fs.mkdirSync(folder, { recursive: true });
  const file = path.join(folder, backupFileName(new Date(backup.createdAt), host));
  const data = zlib.gzipSync(JSON.stringify(backup), { level: 9 });
  // Write beside the target, then rename, so a crash never leaves a half-written backup.
  fs.writeFileSync(`${file}.partial`, data);
  fs.renameSync(`${file}.partial`, file);

  for (const t of backup.tables) console.log(`  ${t.name.padEnd(14)} ${String(t.rows.length).padStart(6)} rows`);
  const kb = Math.round(data.length / 1024);
  console.log(`\nSaved ${file} (${kb} KB) in ${((Date.now() - started) / 1000).toFixed(1)} s.`);
  console.log("It contains learners' emails and password hashes: keep it private.");
}

main().catch((error) => {
  console.error(`Backup failed: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
});
