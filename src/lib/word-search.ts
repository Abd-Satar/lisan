import type { Difficulty, WordSource } from "@/generated/prisma/enums";

/** Words shown per page in the Vocabulary Builder. */
export const WORDS_PER_PAGE = 24;

const ARABIC_MARKS = /[\u064B-\u065F\u0670\u0640]/g;

/** A search as stored: trimmed, at most 60 characters, without Arabic vowel marks or tatweel (the bank has none). */
export function normalizeQuery(q: string | undefined) {
  return q?.replace(ARABIC_MARKS, "").replace(/\s+/g, " ").trim().slice(0, 60) || undefined;
}

/** A page number from the URL: a whole number from 1 up, otherwise 1. */
export function parsePage(value: string | undefined) {
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 ? n : 1;
}

type Rankable = {
  english: string;
  arabic: string;
  arabicAlt: string[];
  source: WordSource;
  level: Difficulty;
};

const LEVEL_ORDER: Record<Difficulty, number> = { BEGINNER: 0, INTERMEDIATE: 1, ADVANCED: 2 };

/**
 * How well a word matches a search: 0 the headword itself (in either language), 1 a headword
 * that starts with it, 2 one that contains it, 3 a match in the definition only.
 */
export function matchRank(word: Rankable, q: string) {
  const needle = q.toLowerCase();
  const english = word.english.toLowerCase();
  const arabic = [word.arabic, ...word.arabicAlt];
  if (english === needle || arabic.includes(q)) return 0;
  if (english.startsWith(needle) || arabic.some((a) => a.startsWith(q))) return 1;
  if (english.includes(needle) || arabic.some((a) => a.includes(q))) return 2;
  return 3;
}

/** Best match first; then the LISAN team's entries, easier words and alphabetical order. */
export function compareForQuery<T extends Rankable>(q: string) {
  return (a: T, b: T) =>
    matchRank(a, q) - matchRank(b, q) ||
    (a.source === b.source ? 0 : a.source === "LISAN" ? -1 : 1) ||
    LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level] ||
    a.english.localeCompare(b.english);
}
