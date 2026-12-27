import { test } from "node:test";
import assert from "node:assert/strict";
import {
  BACKUP_FORMAT,
  BACKUP_VERSION,
  backupFileName,
  canonical,
  chunk,
  isLocalHost,
  migrationDifference,
  orderTables,
  parseBackup,
  quoteIdent,
  sameRows,
} from "./lib";

test("orderTables puts every table after the tables it references", () => {
  // LISAN's own foreign keys.
  const refs: [string, string][] = [
    ["account", "user"],
    ["attempt", "user"],
    ["attempt", "exercise"],
    ["user_word", "user"],
    ["user_word", "word"],
    ["word_review", "user_word"],
    ["translation", "user"],
    ["activity", "user"],
    ["session", "user"], // session isn't backed up: ignored
  ];
  const tables = ["word_review", "word", "user_word", "user", "translation", "exercise", "attempt", "activity", "account"];
  const order = orderTables(tables, refs);
  assert.equal(order.length, tables.length);
  for (const [child, parent] of refs) {
    if (!tables.includes(child)) continue;
    assert.ok(order.indexOf(parent) < order.indexOf(child), `${parent} before ${child}`);
  }
  assert.deepEqual(order.slice(0, 3), ["exercise", "user", "word"]); // ties are alphabetical
});

test("orderTables ignores self-references and rejects cycles", () => {
  assert.deepEqual(orderTables(["a"], [["a", "a"]]), ["a"]);
  assert.throws(() => orderTables(["a", "b"], [["a", "b"], ["b", "a"]]), /cycle: a, b/);
});

test("backupFileName names the source and the UTC time", () => {
  const at = new Date("2026-12-28T14:30:59.999Z");
  assert.equal(backupFileName(at, "aws-0-eu-west-2.pooler.supabase.com"), "lisan-supabase-2026-12-28T1430Z.json.gz");
  assert.equal(backupFileName(at, "localhost"), "lisan-local-2026-12-28T1430Z.json.gz");
  assert.equal(backupFileName(at, "db.Example.org"), "lisan-db-example-org-2026-12-28T1430Z.json.gz");
});

test("isLocalHost recognises only this computer", () => {
  for (const h of ["localhost", "127.0.0.1", "::1", "[::1]", "LOCALHOST"]) assert.ok(isLocalHost(h), h);
  for (const h of ["aws-0-eu-west-2.pooler.supabase.com", "localhost.example.com", "10.0.0.5"]) {
    assert.ok(!isLocalHost(h), h);
  }
});

test("canonical and sameRows ignore key order and row order, nothing else", () => {
  assert.equal(canonical({ b: 1, a: [2, { d: null, c: "x" }] }), '{"a":[2,{"c":"x","d":null}],"b":1}');
  const a = [{ id: "1", n: 2 }, { id: "2", n: 3 }];
  assert.ok(sameRows(a, [{ n: 3, id: "2" }, { n: 2, id: "1" }]));
  assert.ok(!sameRows(a, [{ id: "1", n: 2 }, { id: "2", n: 4 }]));
  assert.ok(!sameRows(a, [{ id: "1", n: 2 }]));
  assert.ok(!sameRows([{ id: "1", n: 1 }, { id: "1", n: 1 }], [{ id: "1", n: 1 }, { id: "2", n: 1 }]));
});

test("migrationDifference lists what each side lacks", () => {
  assert.deepEqual(migrationDifference(["m1", "m2", "m3"], ["m1", "m2", "m4"]), {
    missingFromTarget: ["m3"],
    notInBackup: ["m4"],
  });
  assert.deepEqual(migrationDifference(["m1"], ["m1"]), { missingFromTarget: [], notInBackup: [] });
});

test("chunk splits into batches", () => {
  assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
  assert.deepEqual(chunk([], 2), []);
});

test("quoteIdent quotes table names safely", () => {
  assert.equal(quoteIdent("user"), '"user"');
  assert.equal(quoteIdent('a"b'), '"a""b"');
});

test("parseBackup accepts a backup and rejects anything else", () => {
  const good = {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    createdAt: "2026-12-28T14:30:00.000Z",
    source: "localhost",
    migrations: ["m1"],
    tables: [{ name: "user", rows: [{ id: "1" }] }],
  };
  assert.equal(parseBackup(good), good);
  assert.throws(() => parseBackup(null), /not a LISAN backup/);
  assert.throws(() => parseBackup({ ...good, format: "other" }), /not a LISAN backup/);
  assert.throws(() => parseBackup({ ...good, version: 2 }), /format version 2/);
  assert.throws(() => parseBackup({ ...good, migrations: [1] }), /migrations/);
  assert.throws(() => parseBackup({ ...good, tables: [{ name: "user" }] }), /tables/);
  assert.throws(() => parseBackup({ ...good, tables: [good.tables[0], good.tables[0]] }), /twice/);
  assert.throws(() => parseBackup({ ...good, tables: [{ name: "_prisma_migrations", rows: [] }] }), /must not/);
});
