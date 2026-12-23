import { test } from "node:test";
import assert from "node:assert/strict";
import { detectDirection, isLookup } from "./translate";

test("detectDirection follows the script of the text", () => {
  assert.equal(detectDirection("Once upon a time"), "EN_AR");
  assert.equal(detectDirection("كان يا ما كان"), "AR_EN");
  assert.equal(detectDirection("كلمة deadline تعني موعدًا نهائيًا"), "AR_EN");
  assert.equal(detectDirection("12 / 34"), null);
  assert.equal(detectDirection(""), null);
});

test("isLookup tells words and short phrases from sentences and texts", () => {
  assert.equal(isLookup("deadline"), true);
  assert.equal(isLookup("  break the ice "), true);
  assert.equal(isLookup("موعد نهائي"), true);
  assert.equal(isLookup("It was raining."), false);
  assert.equal(isLookup("هل أنت بخير؟"), false);
  assert.equal(isLookup("one two three four five"), false);
  assert.equal(isLookup("first line\nsecond"), false);
  assert.equal(isLookup(""), false);
});
