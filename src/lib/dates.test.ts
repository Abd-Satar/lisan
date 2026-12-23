import { test } from "node:test";
import assert from "node:assert/strict";
import { addDays, computeStreak, dayKey, isValidTimezone, lastNDays, localHour } from "./dates";

test("dayKey follows the learner's time zone, not UTC", () => {
  // 22:30 UTC on 1 March is already 2 March in Cairo (UTC+2).
  const instant = new Date("2026-03-01T22:30:00Z");
  assert.equal(dayKey(instant, "UTC"), "2026-03-01");
  assert.equal(dayKey(instant, "Africa/Cairo"), "2026-03-02");
  assert.equal(localHour("Africa/Cairo", instant), 0);
});

test("addDays crosses month and year boundaries", () => {
  assert.equal(addDays("2026-02-28", 1), "2026-03-01");
  assert.equal(addDays("2026-01-01", -1), "2025-12-31");
});

test("lastNDays returns oldest first and ends today", () => {
  const now = new Date("2026-12-16T10:00:00Z");
  assert.deepEqual(lastNDays(3, "UTC", now), ["2026-12-14", "2026-12-15", "2026-12-16"]);
});

test("streak counts consecutive days ending today", () => {
  const now = new Date("2026-12-16T10:00:00Z");
  assert.equal(computeStreak(new Set(["2026-12-14", "2026-12-15", "2026-12-16"]), "UTC", now), 3);
});

test("streak survives until the day ends when today has no practice yet", () => {
  const now = new Date("2026-12-16T10:00:00Z");
  assert.equal(computeStreak(new Set(["2026-12-14", "2026-12-15"]), "UTC", now), 2);
});

test("a missed day resets the streak", () => {
  const now = new Date("2026-12-16T10:00:00Z");
  assert.equal(computeStreak(new Set(["2026-12-13", "2026-12-14"]), "UTC", now), 0);
  assert.equal(computeStreak(new Set(), "UTC", now), 0);
});

test("isValidTimezone", () => {
  assert.equal(isValidTimezone("Africa/Cairo"), true);
  assert.equal(isValidTimezone("Mars/Olympus"), false);
});
