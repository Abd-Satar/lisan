// The automatic grade: an estimate computed without an AI model.
// It compares the translation with the exercise's model translations, so a valid
// translation worded differently scores lower than it deserves. The interface says so.

import type { KeyTerm, TranslationChoice } from "@/lib/content-types";
import { checkKeyTerms, normalize } from "@/lib/evaluate";
import { makeGrade, type AutoNote, type CriterionScores, type Grade } from "@/lib/grade";

const MAX_N = 6;
const BETA = 2;

function ngrams(text: string, n: number): Map<string, number> {
  const counts = new Map<string, number>();
  for (let i = 0; i + n <= text.length; i++) {
    const gram = text.slice(i, i + n);
    counts.set(gram, (counts.get(gram) ?? 0) + 1);
  }
  return counts;
}

/**
 * chrF (Popović 2015): the F-score of character n-grams, n = 1..6, with recall weighted
 * twice as much as precision. Whitespace is ignored. Returns 0–1.
 */
export function chrF(hypothesis: string, reference: string): number {
  const hyp = normalize(hypothesis).replace(/\s+/g, "");
  const ref = normalize(reference).replace(/\s+/g, "");
  if (!hyp || !ref) return 0;
  let precision = 0;
  let recall = 0;
  let orders = 0;
  for (let n = 1; n <= MAX_N; n++) {
    const h = ngrams(hyp, n);
    const r = ngrams(ref, n);
    const hTotal = Math.max(0, hyp.length - n + 1);
    const rTotal = Math.max(0, ref.length - n + 1);
    if (!hTotal || !rTotal) continue;
    let overlap = 0;
    for (const [gram, count] of h) overlap += Math.min(count, r.get(gram) ?? 0);
    precision += overlap / hTotal;
    recall += overlap / rTotal;
    orders++;
  }
  if (!orders) return 0;
  precision /= orders;
  recall /= orders;
  if (!precision && !recall) return 0;
  const b2 = BETA * BETA;
  return ((1 + b2) * precision * recall) / (b2 * precision + recall);
}

/** Share of the letters in the text that are in the target script, 0–1. */
export function scriptShare(text: string, target: "ar" | "en"): number {
  const arabic = text.match(/[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/g)?.length ?? 0;
  const latin = text.match(/[A-Za-z\u00C0-\u024F]/g)?.length ?? 0;
  const letters = arabic + latin;
  if (!letters) return 0;
  return (target === "ar" ? arabic : latin) / letters;
}

/** Does the translation contain this phrase? Words must match whole; "…" separates parts that must all appear. */
function containsPhrase(text: string, phrase: string): boolean {
  const parts = phrase
    .split("…")
    .map((p) => normalize(p).replace(/[.,،؛;:!?]+$/u, "").trim())
    .filter((p) => p.length >= 2);
  if (!parts.length) return false;
  return parts.every((part) => {
    const escaped = part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|[^\\p{L}])${escaped}($|[^\\p{L}])`, "u").test(text);
  });
}

function band(value: number, floors: [number, number, number, number]): number {
  // floors are the lowest values for scores 2, 3, 4 and 5.
  return 1 + floors.filter((f) => value >= f).length;
}

export type AutoGradeInput = {
  translation: string;
  target: "ar" | "en";
  suggestions: string[];
  keyTerms: KeyTerm[];
  choices: TranslationChoice[];
};

export function autoGrade({ translation, target, suggestions, keyTerms, choices }: AutoGradeInput): Grade & {
  terms: ReturnType<typeof checkKeyTerms>;
} {
  const terms = checkKeyTerms(translation, keyTerms);
  const notes: AutoNote[] = [];
  const text = normalize(translation);

  // Closeness to the nearest model translation.
  const similarity = suggestions.reduce((best, s) => Math.max(best, chrF(translation, s)), 0);
  const nearest = suggestions.reduce((a, b) => (chrF(translation, b) > chrF(translation, a) ? b : a), suggestions[0] ?? "");
  const lengthRatio = nearest ? normalize(translation).length / normalize(nearest).length : 1;
  const share = scriptShare(translation, target);

  let accuracy = band(similarity, [0.15, 0.27, 0.4, 0.58]);
  let language = band(similarity, [0.12, 0.22, 0.36, 0.55]);
  let terminology = keyTerms.length ? 1 + (4 * terms.score) / 100 : accuracy;
  let style = 3;

  if (similarity >= 0.58) notes.push({ code: "closeToModel" });

  // Renderings the exercise marks as literal, and ones it recommends.
  const literal: string[] = [];
  let recommended = 0;
  for (const choice of choices) {
    for (const option of choice.options) {
      if (!containsPhrase(text, option.text)) continue;
      if (option.avoid) literal.push(option.text);
      else recommended++;
    }
  }
  if (literal.length) {
    notes.push({ code: "literal", items: literal });
    style = 2;
  } else if (recommended || similarity >= 0.4) {
    style = similarity >= 0.58 ? 5 : 4;
  }

  const missing = terms.results.filter((r) => !r.matched).map((r) => r.source);
  if (missing.length) notes.push({ code: "missingTerms", items: missing });

  if (lengthRatio < 0.5) {
    // More than half the meaning is missing.
    notes.push({ code: "tooShort" });
    accuracy = 1;
    style = Math.min(style, 3);
  } else if (lengthRatio > 2) {
    notes.push({ code: "tooLong" });
    accuracy = Math.min(accuracy, 3);
    style = Math.min(style, 3);
  }

  if (share < 0.6) {
    // Mostly the wrong language: nothing else can be judged.
    notes.unshift({ code: "wrongScript" });
    accuracy = language = terminology = style = 1;
  }

  const criteria: CriterionScores = { accuracy, terminology, language, style };
  return { ...makeGrade("auto", { criteria, feedback: null, notes }), terms };
}
