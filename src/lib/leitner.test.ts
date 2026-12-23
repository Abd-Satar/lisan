import { test } from "node:test";
import assert from "node:assert/strict";
import { INTERVAL_DAYS, MASTERED_BOX, nextReview, separateSameWord } from "./leitner";

const now = new Date("2026-12-18T10:00:00Z");
const days = (d: Date) => (d.getTime() - now.getTime()) / 86_400_000;

test("a known card moves up a box and waits for that box's interval", () => {
  assert.deepEqual(nextReview(0, true, now).box, 1);
  assert.equal(days(nextReview(0, true, now).dueAt), INTERVAL_DAYS[1]);
  assert.equal(days(nextReview(3, true, now).dueAt), INTERVAL_DAYS[4]);
  assert.ok(nextReview(MASTERED_BOX - 1, true, now).box >= MASTERED_BOX);
});

test("the top box is a ceiling", () => {
  const top = INTERVAL_DAYS.length - 1;
  assert.equal(nextReview(top, true, now).box, top);
});

test("a missed card drops to the first box and returns in ten minutes", () => {
  const r = nextReview(4, false, now);
  assert.equal(r.box, 0);
  assert.equal(r.dueAt.getTime() - now.getTime(), 10 * 60_000);
});

test("the two directions of a word are never shown back to back when it can be avoided", () => {
  const cards = [
    { id: "a", d: "EN_AR" },
    { id: "a", d: "AR_EN" },
    { id: "b", d: "EN_AR" },
    { id: "b", d: "AR_EN" },
    { id: "c", d: "EN_AR" },
  ];
  const out = separateSameWord(cards);
  assert.equal(out.length, cards.length);
  assert.deepEqual(new Set(out), new Set(cards));
  for (let i = 1; i < out.length; i++) assert.notEqual(out[i].id, out[i - 1].id, JSON.stringify(out));
  // Nothing to separate: order is kept.
  assert.deepEqual(separateSameWord([{ id: "x" }, { id: "y" }]), [{ id: "x" }, { id: "y" }]);
  // Only one word: nothing to swap with.
  assert.equal(separateSameWord([{ id: "a" }, { id: "a" }]).length, 2);
});
