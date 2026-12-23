import { test } from "node:test";
import assert from "node:assert/strict";
import { checkKeyTerms, normalize, wordCount } from "./evaluate";
import { exercises } from "../content/exercises";

test("normalize unifies Arabic spelling variants", () => {
  assert.equal(normalize("إِنَّهَا"), normalize("انها"));
  assert.equal(normalize("مدرسة"), normalize("مدرسه"));
  assert.equal(normalize("مستشفى"), normalize("مستشفي"));
  assert.equal(normalize("ســـلام"), "سلام"); // tatweel
  assert.equal(normalize("مرفقًا"), "مرفقا"); // tanween
});

test("normalize folds English case, quotes and spacing", () => {
  assert.equal(normalize("  Make   Yourself’s  “Home” "), "make yourself's \"home\"");
});

test("checkKeyTerms finds accepted renderings, including inside prefixed Arabic words", () => {
  const { results, score } = checkKeyTerms("تفتح المكتبة أبوابها، ويمكن للطلاب استعارة الكتب", [
    { source: "library", accepted: ["المكتبة", "مكتبة"] },
    { source: "borrow", accepted: ["استعارة"] },
    { source: "students", accepted: ["الطلاب"] },
    { source: "fine", accepted: ["غرامة"] },
  ]);
  assert.deepEqual(
    results.map((r) => Boolean(r.matched)),
    [true, true, true, false],
  );
  assert.equal(score, 75);
});

test("checkKeyTerms ignores diacritics and hamza in the learner's text", () => {
  const { score } = checkKeyTerms("أُجِّلَت المُباراة", [{ source: "postponed", accepted: ["اجلت"] }]);
  assert.equal(score, 100);
});

test("checkKeyTerms scores an empty term list as 0", () => {
  assert.equal(checkKeyTerms("anything", []).score, 0);
});

test("every model translation passes its own key-term check", () => {
  for (const exercise of exercises) {
    const { results } = checkKeyTerms(exercise.suggestions[0], exercise.keyTerms);
    const missing = results.filter((r) => !r.matched).map((r) => r.source);
    assert.deepEqual(missing, [], `${exercise.slug}: model translation misses ${missing.join(", ")}`);
  }
});

test("no rendering flagged 'avoid' counts as an accepted key term", () => {
  for (const exercise of exercises) {
    const avoided = exercise.choices.flatMap((c) => c.options.filter((o) => o.avoid).map((o) => o.text));
    for (const text of avoided) {
      const { results } = checkKeyTerms(text, exercise.keyTerms);
      const sneaky = results.filter((r) => r.matched && normalize(r.matched).split(" ").length > 1);
      assert.deepEqual(sneaky, [], `${exercise.slug}: avoided "${text}" matches a multi-word accepted term`);
    }
  }
});

test("wordCount", () => {
  assert.equal(wordCount("  "), 0);
  assert.equal(wordCount("تفتح المكتبة  أبوابها\n غدًا"), 4);
});
