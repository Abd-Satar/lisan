// Shared by the Translator page and its server action.

import { scriptShare } from "@/lib/grade-auto";

export type TranslateDirection = "EN_AR" | "AR_EN";

/** The longest text one request translates: a long anecdote or a short story (about 600–700 English words). */
export const MAX_TRANSLATE_CHARS = 4000;

/** AI translations a learner can request per hour. */
export const AI_TRANSLATIONS_PER_HOUR = 30;

/** A translator's note on one choice: the source wording, how it was rendered, and why. */
export type TranslatorNote = { source: string; rendering: string; explanation: string };

/**
 * The direction the text itself suggests: mostly Arabic letters means Arabic → English, mostly
 * Latin letters English → Arabic. Null when there are no letters to go by (or an even mix).
 */
export function detectDirection(text: string): TranslateDirection | null {
  const arabic = scriptShare(text, "ar");
  const latin = scriptShare(text, "en");
  if (arabic === 0 && latin === 0) return null;
  if (arabic > 0.6) return "AR_EN";
  if (latin > 0.6) return "EN_AR";
  return null;
}

/**
 * A word or short phrase, as opposed to a sentence or a text: at most four words and 40 characters,
 * on one line, and not ending like a sentence. These are also looked up in the word bank.
 */
export function isLookup(text: string): boolean {
  const t = text.trim();
  if (!t || t.length > 40 || /\n/.test(t)) return false;
  if (/[.!?؟。]["”’»)]*$/.test(t)) return false;
  return t.split(/\s+/).length <= 4;
}

export const sourceLang = (d: TranslateDirection) => (d === "EN_AR" ? "en" : "ar");
export const targetLang = (d: TranslateDirection) => (d === "EN_AR" ? "ar" : "en");
