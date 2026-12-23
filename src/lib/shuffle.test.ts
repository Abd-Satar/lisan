import { test } from "node:test";
import assert from "node:assert/strict";
import { shuffle } from "./shuffle";

test("shuffle keeps every item and leaves the input alone", () => {
  const input = Object.freeze([1, 2, 3, 4, 5, 6, 7, 8]);
  const out = shuffle(input);
  assert.deepEqual([...out].sort((a, b) => a - b), [...input]);
  assert.deepEqual(input, [1, 2, 3, 4, 5, 6, 7, 8]);
});

test("shuffle produces different orders", () => {
  const input = Array.from({ length: 16 }, (_, i) => i);
  const orders = new Set(Array.from({ length: 20 }, () => shuffle(input).join(",")));
  assert.ok(orders.size > 1);
});
