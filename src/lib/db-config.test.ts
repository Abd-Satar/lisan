import { test } from "node:test";
import assert from "node:assert/strict";
import { pgConfig } from "./db-config";

test("a local database without sslmode connects as before", () => {
  const url = "postgres://postgres:secret@localhost:51217/template1";
  assert.deepEqual(pgConfig(url, { max: 1 }), { max: 1, connectionString: url });
});

test("Supabase always gets verified SSL, even without sslmode", () => {
  const config = pgConfig("postgresql://postgres.ref:secret@aws-0-eu-west-2.pooler.supabase.com:6543/postgres");
  assert.ok(config.ssl && typeof config.ssl === "object");
  assert.equal(config.ssl.rejectUnauthorized, true);
  assert.match(String(config.ssl.ca), /BEGIN CERTIFICATE/);
});

test("sslmode leaves the URL, so it cannot override the verified settings", () => {
  const config = pgConfig("postgresql://u:p@db.example.com:5432/app?sslmode=require&application_name=lisan");
  assert.equal(config.connectionString, "postgresql://u:p@db.example.com:5432/app?application_name=lisan");
  assert.ok(config.ssl);
});

test("sslmode=disable is respected", () => {
  const url = "postgresql://u:p@aws-0-eu-west-2.pooler.supabase.com:5432/postgres?sslmode=disable";
  assert.equal(pgConfig(url).ssl, undefined);
});
