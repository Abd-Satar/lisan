import { test } from "node:test";
import assert from "node:assert/strict";
import { PHRASE_KINDS, phrasebank } from "./phrasebank";
import { SUBJECTS } from "../lib/labels";

const ARABIC = /[\u0600-\u06FF]/;
const LATIN = /[A-Za-z]/;

test("every field has at least four of each kind, so shuffling shows something new", () => {
  for (const { value } of SUBJECTS) {
    for (const kind of PHRASE_KINDS) {
      assert.ok(phrasebank[value][kind].length >= 4, `${value} ${kind}`);
    }
  }
});

test("each entry pairs English with Arabic, and every idiom explains its equivalent in both languages", () => {
  for (const { value } of SUBJECTS) {
    for (const kind of PHRASE_KINDS) {
      for (const item of phrasebank[value][kind]) {
        const where = `${value} ${kind} "${item.en}"`;
        assert.ok(LATIN.test(item.en) && !ARABIC.test(item.en), where);
        assert.ok(ARABIC.test(item.ar) && !LATIN.test(item.ar), where);
        if (kind === "idioms") {
          assert.ok(item.note, `${where} needs a note`);
          assert.ok(item.note.en.trim() && ARABIC.test(item.note.ar), where);
        }
      }
    }
  }
});

test("no entry appears twice", () => {
  const seen = new Set<string>();
  for (const { value } of SUBJECTS) {
    for (const kind of PHRASE_KINDS) {
      for (const item of phrasebank[value][kind]) {
        const key = item.en.toLowerCase();
        assert.ok(!seen.has(key), `duplicate: ${item.en}`);
        seen.add(key);
      }
    }
  }
});
