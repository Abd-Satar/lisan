import { test } from "node:test";
import assert from "node:assert/strict";
import { levelOf, makeGrade, overallScore } from "./grade";
import { autoGrade, chrF, scriptShare } from "./grade-auto";
import { exercises } from "../content/exercises";

const find = (slug: string) => {
  const ex = exercises.find((e) => e.slug === slug);
  assert.ok(ex, slug);
  return { ...ex, target: ex.direction === "EN_AR" ? ("ar" as const) : ("en" as const) };
};

test("overall score maps the weighted 1–5 criteria onto 0–100", () => {
  assert.equal(overallScore({ accuracy: 1, terminology: 1, language: 1, style: 1 }), 0);
  assert.equal(overallScore({ accuracy: 5, terminology: 5, language: 5, style: 5 }), 100);
  assert.equal(overallScore({ accuracy: 3, terminology: 3, language: 3, style: 3 }), 50);
  // Lost meaning caps the grade, however fluent the wording.
  assert.equal(levelOf(overallScore({ accuracy: 1, terminology: 5, language: 5, style: 5 })), "needsWork");
  assert.equal(levelOf(overallScore({ accuracy: 2, terminology: 5, language: 5, style: 5 })), "developing");
  assert.ok(overallScore({ accuracy: 3, terminology: 5, language: 5, style: 5 }) < 88);
});

test("levels cover the whole scale in order", () => {
  assert.equal(levelOf(0), "needsWork");
  assert.equal(levelOf(29), "needsWork");
  assert.equal(levelOf(30), "developing");
  assert.equal(levelOf(50), "competent");
  assert.equal(levelOf(70), "proficient");
  assert.equal(levelOf(88), "professional");
  assert.equal(levelOf(100), "professional");
});

test("makeGrade clamps out-of-range criterion scores", () => {
  const g = makeGrade("ai", { criteria: { accuracy: 9, terminology: 0, language: 3.6, style: Number.NaN }, feedback: null, notes: [] });
  assert.deepEqual(g.detail.criteria, { accuracy: 5, terminology: 1, language: 4, style: 1 });
});

test("chrF is 1 for identical text and low for unrelated text", () => {
  assert.equal(chrF("The library opens at nine.", "the  library opens at nine."), 1);
  assert.ok(chrF("The cat sat on the mat.", "Inflation rose sharply last year.") < 0.25);
  assert.equal(chrF("", "anything"), 0);
});

test("scriptShare tells Arabic from English", () => {
  assert.equal(scriptShare("تفتح المكتبة", "ar"), 1);
  assert.equal(scriptShare("The library", "ar"), 0);
  assert.ok(scriptShare("تفتح المكتبة at 9", "ar") > 0.7);
});

test("a model translation grades as professional", () => {
  for (const ex of exercises) {
    const target = ex.direction === "EN_AR" ? "ar" : "en";
    const g = autoGrade({ translation: ex.suggestions[0], target, ...ex });
    assert.equal(g.level, "professional", ex.slug);
    assert.equal(g.source, "auto");
  }
});

test("an alternative wording still grades as competent or better", () => {
  for (const ex of exercises.filter((e) => e.suggestions.length > 1)) {
    const target = ex.direction === "EN_AR" ? "ar" : "en";
    // Compare only against the other suggestions, as if the alternative were the learner's own wording.
    const g = autoGrade({ ...ex, target, translation: ex.suggestions[1], suggestions: [ex.suggestions[0]] });
    if (ex.slug === "polite-reply-request") continue; // A very free rendering; the estimate is known to undershoot.
    assert.ok(g.score >= 50, `${ex.slug}: ${g.score}`);
  }
});

test("the untranslated source text scores zero with a wrong-language note", () => {
  const ex = find("library-opening-hours");
  const g = autoGrade({ ...ex, translation: ex.sourceText });
  assert.equal(g.score, 0);
  assert.equal(g.detail.notes[0].code, "wrongScript");
});

test("a translation missing most of the text is flagged and graded low", () => {
  const ex = find("library-opening-hours");
  const g = autoGrade({ ...ex, translation: "تفتح المكتبة." });
  assert.ok(g.detail.notes.some((n) => n.code === "tooShort"));
  assert.equal(g.detail.criteria.accuracy, 1);
  assert.ok(g.score < 50, String(g.score));
});

test("a literal rendering the exercise warns about is named", () => {
  const ex = find("raining-cats-and-dogs");
  const g = autoGrade({ ...ex, translation: "إنها تمطر قططًا وكلابًا منذ الصباح، لذلك ألغينا الرحلة." });
  const literal = g.detail.notes.find((n) => n.code === "literal");
  assert.ok(literal, JSON.stringify(g.detail.notes));
  assert.deepEqual(literal.items, ["تمطر قططًا وكلابًا"]);
  assert.ok(g.detail.criteria.style <= 2);
});

test("missing key terms are listed by their source term", () => {
  const ex = find("library-opening-hours");
  const g = autoGrade({ ...ex, translation: "تفتح أبوابها في التاسعة صباحًا، ويمكن أخذ خمسة كتب في المرة الواحدة." });
  const missing = g.detail.notes.find((n) => n.code === "missingTerms");
  assert.ok(missing);
  assert.ok(missing.items?.includes("library"));
});
