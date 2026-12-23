import type { KeyTerm } from "@/lib/content-types";

const ARABIC_DIACRITICS = /[ؐ-ًؚ-ٰٟۖ-ۭ]/g;
const TATWEEL = /ـ/g;

/**
 * Normalises text so that spelling variants compare equal:
 * - Arabic: removes diacritics and tatweel, and unifies alef, hamza carriers, ta marbuta and alef maqsura.
 * - English: lower case, straight quotes, single spaces.
 */
export function normalize(text: string): string {
  return text
    .normalize("NFKC")
    .replace(ARABIC_DIACRITICS, "")
    .replace(TATWEEL, "")
    .replace(/[إأآٱ]/g, "ا")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[‘’`]/g, "'")
    .replace(/[“”«»]/g, '"')
    .toLowerCase()
    .replace(/[\s ]+/g, " ")
    .trim();
}

export type TermResult = { source: string; accepted: string[]; matched: string | null };

/**
 * Normalised forms of an accepted term to look for. Arabic drops the alef of the article
 * after the preposition لـ (ل + الطلاب = للطلاب), so a term starting with ال also matches
 * the contracted form.
 */
function variants(term: string): string[] {
  const t = normalize(term);
  return t.startsWith("ال") ? [t, `لل${t.slice(2)}`] : [t];
}

/**
 * Checks which key terms the translation renders with an accepted equivalent.
 * This is a guide for self-review, not a grade: a valid translation can use other words.
 */
export function checkKeyTerms(translation: string, terms: KeyTerm[]): { results: TermResult[]; score: number } {
  const text = normalize(translation);
  const results = terms.map((term) => ({
    source: term.source,
    accepted: term.accepted,
    matched: term.accepted.find((option) => variants(option).some((v) => text.includes(v))) ?? null,
  }));
  const hits = results.filter((r) => r.matched).length;
  const score = terms.length ? Math.round((hits / terms.length) * 100) : 0;
  return { results, score };
}

export function wordCount(text: string): number {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}
