// Shared by backup.ts and restore.ts. The functions at the top are pure (and unit-tested in
// lib.test.ts); the ones at the bottom read the database's catalog and rows.

import { Client } from "pg";
import { pgConfig } from "../../src/lib/db-config";

export const BACKUP_FORMAT = "lisan-backup";
export const BACKUP_VERSION = 1;

/**
 * Tables a backup leaves out. Sessions are sign-in secrets, verification rows are short-lived
 * password-reset tokens, and rate-limit rows are counters that reset within minutes. Losing them
 * only means everyone signs in again after a restore.
 */
export const SKIPPED_TABLES: readonly string[] = ["session", "verification", "rate_limit"];

/** Prisma's own bookkeeping table: compared between databases, never copied. */
export const MIGRATIONS_TABLE = "_prisma_migrations";

export type Row = Record<string, unknown>;
export type BackupTable = { name: string; rows: Row[] };
export type Backup = {
  format: typeof BACKUP_FORMAT;
  version: typeof BACKUP_VERSION;
  createdAt: string;
  /** Host name of the database the backup came from (never the password). */
  source: string;
  /** Migrations applied to the source; a restore needs the same ones. */
  migrations: string[];
  /** In an order where every table comes after the tables it references. */
  tables: BackupTable[];
};

/**
 * Orders tables so each comes after the tables it references, so rows can be inserted with
 * foreign keys checked. `references` holds [table, referencedTable] pairs; pairs that name a
 * table outside `tables`, or a table referencing itself, are ignored. Ties are alphabetical,
 * so the order is stable.
 */
export function orderTables(tables: string[], references: [string, string][]): string[] {
  const wanted = new Set(tables);
  const parents = new Map(tables.map((t) => [t, new Set<string>()]));
  for (const [table, referenced] of references) {
    if (table !== referenced && wanted.has(table) && wanted.has(referenced)) parents.get(table)!.add(referenced);
  }
  const ordered: string[] = [];
  const placed = new Set<string>();
  while (ordered.length < wanted.size) {
    const ready = [...wanted]
      .filter((t) => !placed.has(t) && [...parents.get(t)!].every((p) => placed.has(p)))
      .sort();
    if (ready.length === 0) {
      const left = [...wanted].filter((t) => !placed.has(t)).sort();
      throw new Error(`Tables reference each other in a cycle: ${left.join(", ")}`);
    }
    for (const t of ready) {
      ordered.push(t);
      placed.add(t);
    }
  }
  return ordered;
}

export function isLocalHost(hostname: string): boolean {
  return ["localhost", "127.0.0.1", "::1", "[::1]"].includes(hostname.toLowerCase());
}

/** For example lisan-supabase-2026-12-28T1430Z.json.gz (the time is UTC). */
export function backupFileName(date: Date, hostname: string): string {
  const label = isLocalHost(hostname)
    ? "local"
    : /\.supabase\.(com|co)$/.test(hostname)
      ? "supabase"
      : hostname.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
  const iso = date.toISOString(); // 2026-12-28T14:30:05.123Z
  return `lisan-${label}-${iso.slice(0, 10)}T${iso.slice(11, 13)}${iso.slice(14, 16)}Z.json.gz`;
}

/** JSON with object keys sorted, so two rows compare equal whatever their key order. */
export function canonical(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
  if (value && typeof value === "object") {
    const entries = Object.entries(value as Row).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
    return `{${entries.map(([k, v]) => `${JSON.stringify(k)}:${canonical(v)}`).join(",")}}`;
  }
  return JSON.stringify(value) ?? "null";
}

/** True when the two row lists hold the same rows, in any order. */
export function sameRows(a: Row[], b: Row[]): boolean {
  if (a.length !== b.length) return false;
  const x = a.map(canonical).sort();
  const y = b.map(canonical).sort();
  return x.every((row, i) => row === y[i]);
}

/** Migrations in one list and not the other, to explain why a restore was refused. */
export function migrationDifference(backup: string[], target: string[]) {
  const inTarget = new Set(target);
  const inBackup = new Set(backup);
  return {
    missingFromTarget: backup.filter((m) => !inTarget.has(m)),
    notInBackup: target.filter((m) => !inBackup.has(m)),
  };
}

export function chunk<T>(items: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}

/** Checks that parsed JSON is a LISAN backup this version can restore, and returns it typed. */
export function parseBackup(data: unknown): Backup {
  const b = data as Partial<Backup> | null;
  if (!b || typeof b !== "object" || b.format !== BACKUP_FORMAT) throw new Error("This file is not a LISAN backup.");
  if (b.version !== BACKUP_VERSION) {
    throw new Error(`This backup is format version ${String(b.version)}; this script reads version ${BACKUP_VERSION}.`);
  }
  if (!Array.isArray(b.migrations) || !b.migrations.every((m) => typeof m === "string")) {
    throw new Error("The backup's list of migrations is missing or malformed.");
  }
  if (!Array.isArray(b.tables) || !b.tables.every((t) => t && typeof t.name === "string" && Array.isArray(t.rows))) {
    throw new Error("The backup's tables are missing or malformed.");
  }
  const names = b.tables.map((t) => t.name);
  if (new Set(names).size !== names.length) throw new Error("The backup lists a table twice.");
  if (names.includes(MIGRATIONS_TABLE)) throw new Error(`The backup must not contain ${MIGRATIONS_TABLE}.`);
  return b as Backup;
}

// ── Database access ──────────────────────────────────────────────────────────────────────────

export const quoteIdent = (name: string) => `"${name.replace(/"/g, '""')}"`;

/** One connection, with the same SSL handling as the app (Supabase's certificate is verified). */
export async function connect(connectionString: string): Promise<Client> {
  const client = new Client(pgConfig(connectionString));
  await client.connect();
  return client;
}

/** Ordinary tables in the public schema, without Prisma's migrations table. */
export async function listTables(client: Client): Promise<string[]> {
  const { rows } = await client.query<{ name: string }>(
    `SELECT tablename AS name FROM pg_tables WHERE schemaname = 'public' AND tablename <> $1 ORDER BY tablename`,
    [MIGRATIONS_TABLE],
  );
  return rows.map((r) => r.name);
}

/** Foreign keys between public tables, as [table, referencedTable] pairs. */
export async function listReferences(client: Client): Promise<[string, string][]> {
  const { rows } = await client.query<{ child: string; parent: string }>(
    `SELECT c.relname AS child, p.relname AS parent
       FROM pg_constraint k
       JOIN pg_class c ON c.oid = k.conrelid
       JOIN pg_class p ON p.oid = k.confrelid
       JOIN pg_namespace n ON n.oid = c.relnamespace
      WHERE k.contype = 'f' AND n.nspname = 'public'`,
  );
  return rows.map((r) => [r.child, r.parent]);
}

/** Names of the migrations that finished and were not rolled back. */
export async function appliedMigrations(client: Client): Promise<string[]> {
  const { rows } = await client.query<{ name: string }>(
    `SELECT migration_name AS name FROM ${quoteIdent(MIGRATIONS_TABLE)}
      WHERE finished_at IS NOT NULL AND rolled_back_at IS NULL
      ORDER BY migration_name`,
  );
  return rows.map((r) => r.name);
}

/**
 * Every row of a table, as Postgres renders it in JSON (timestamps in ISO 8601, enums as text).
 * json_populate_recordset turns these back into the same values on restore.
 */
export async function readRows(client: Client, table: string): Promise<Row[]> {
  const { rows } = await client.query<{ rows: string }>(
    `SELECT coalesce(json_agg(t), '[]'::json)::text AS rows FROM ${quoteIdent(table)} t`,
  );
  return JSON.parse(rows[0].rows) as Row[];
}
