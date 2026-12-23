import { test } from "node:test";
import assert from "node:assert/strict";
import { specimens } from "./specimens";

const ARABIC = /[\u0600-\u06FF]/;
const LATIN = /[A-Za-z]/;

test("there are enough examples, in both directions", () => {
  assert.ok(specimens.length >= 12);
  assert.ok(specimens.filter((s) => s.lang === "en").length >= 6);
  assert.ok(specimens.filter((s) => s.lang === "ar").length >= 4);
  // The server renders the first one: keep the original example there.
  assert.equal(specimens[0].mark, "cats and dogs");
});

test("each example has a source in its language and renderings in the other", () => {
  for (const s of specimens) {
    const source = `${s.before}${s.mark}${s.after}`;
    assert.ok(s.mark.trim(), "empty highlight");
    assert.match(source, s.lang === "ar" ? ARABIC : LATIN, source);
    for (const o of s.options) {
      if (s.lang === "en") assert.match(o.text, ARABIC, o.text);
      else assert.doesNotMatch(o.text, ARABIC, o.text);
    }
  }
});

test("each example shows one rendering to avoid and two that work, with notes in both languages", () => {
  for (const s of specimens) {
    assert.equal(s.options.filter((o) => !o.ok).length, 1, s.mark);
    for (const o of s.options) {
      assert.ok(o.note.en.trim() && o.note.ar.trim(), s.mark);
      assert.match(o.note.ar, ARABIC, o.note.ar);
    }
  }
});

test("no example appears twice", () => {
  assert.equal(new Set(specimens.map((s) => s.mark)).size, specimens.length);
});
