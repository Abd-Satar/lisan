import { test } from "node:test";
import assert from "node:assert/strict";
import { exercises } from "./exercises";
import { exercisesAr } from "./exercises-ar";

const ARABIC = /[\u0600-\u06FF]/;
const SUBJECTS = ["GENERAL", "LITERATURE", "MEDIA", "BUSINESS", "ACADEMIC", "SCIENTIFIC", "CULTURAL"] as const;
const LEVELS = ["BEGINNER", "INTERMEDIATE", "ADVANCED"] as const;
const DIRECTIONS = ["EN_AR", "AR_EN"] as const;

test("slugs are unique", () => {
  const slugs = exercises.map((e) => e.slug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test("every field, level and direction has at least one exercise", () => {
  const empty: string[] = [];
  for (const subject of SUBJECTS)
    for (const level of LEVELS)
      for (const direction of DIRECTIONS)
        if (!exercises.some((e) => e.subject === subject && e.difficulty === level && e.direction === direction))
          empty.push(`${subject} ${level} ${direction}`);
  assert.deepEqual(empty, []);
});

test("every exercise has an Arabic title, brief and technique, and no stray entries", () => {
  for (const e of exercises) {
    const ar = exercisesAr[e.slug];
    assert.ok(ar, `${e.slug}: no Arabic entry`);
    for (const value of [ar.titleAr, ar.briefAr, ar.techniqueAr]) assert.match(value, ARABIC, e.slug);
  }
  const slugs = new Set(exercises.map((e) => e.slug));
  assert.deepEqual(Object.keys(exercisesAr).filter((s) => !slugs.has(s)), []);
});

test("every translation choice has its note in English and Arabic", () => {
  for (const e of exercises)
    for (const c of e.choices)
      for (const o of c.options) {
        assert.match(o.note, /[A-Za-z]/, `${e.slug}: ${o.text} has no English note`);
        assert.ok(o.noteAr, `${e.slug}: ${o.text} has no Arabic note`);
        // Mostly Arabic: English words may be quoted, but the note itself is in Arabic.
        const arabic = (o.noteAr.match(/[\u0600-\u06FF]/g) ?? []).length;
        const latin = (o.noteAr.match(/[A-Za-z]/g) ?? []).length;
        assert.ok(arabic > latin, `${e.slug}: ${o.text}: Arabic note is mostly English`);
      }
});

test("texts are in the right script for their direction", () => {
  for (const e of exercises) {
    const sourceIsArabic = e.direction === "AR_EN";
    assert.equal(ARABIC.test(e.sourceText), sourceIsArabic, `${e.slug}: source`);
    for (const s of e.suggestions) assert.equal(ARABIC.test(s), !sourceIsArabic, `${e.slug}: suggestion`);
  }
});

test("each exercise is complete", () => {
  for (const e of exercises) {
    assert.ok(e.suggestions.length >= 1, e.slug);
    assert.ok(e.choices.length >= 1, e.slug);
    assert.ok(e.keyTerms.length >= 2, e.slug);
    assert.ok(e.choices.every((c) => c.options.length >= 1), e.slug);
    assert.ok(e.estimatedMinutes > 0 && e.estimatedMinutes <= 15, e.slug);
  }
});
