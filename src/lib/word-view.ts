import type { Difficulty, Direction, Subject, WordSource, WordStatus } from "@/generated/prisma/enums";
import { MASTERED_BOX } from "@/lib/leitner";

/** What a word card shows. Built on the server, rendered by the client WordCard. */
export type WordView = {
  id: string;
  english: string;
  arabic: string;
  arabicAlt: string[];
  partOfSpeech: string;
  definition: string;
  /** Arabic definition for the Arabic interface; null for words not yet translated. */
  definitionAr: string | null;
  exampleEn: string | null;
  exampleAr: string | null;
  ipa: string | null;
  pronunciation: string | null;
  synonyms: string[];
  antonyms: string[];
  usageNote: string | null;
  level: Difficulty;
  /** WIKTIONARY entries are CC BY-SA 4.0 and link back to their source. */
  source: WordSource;
  subjectLabel: string;
  status: WordStatus | null;
  /** Leitner box in each direction, capped at the mastery box (4); null when not saved. */
  progress: { EN_AR: number; AR_EN: number } | null;
};

type WordRow = Omit<WordView, "subjectLabel" | "status" | "progress"> & {
  subject: Subject;
  progress: { status: WordStatus; reviews: { direction: Direction; box: number }[] } | null;
};

export function toWordView(w: WordRow, subjectLabels: Record<Subject, string>): WordView {
  const box = (d: Direction) => Math.min(w.progress?.reviews.find((r) => r.direction === d)?.box ?? 0, MASTERED_BOX);
  return {
    id: w.id,
    english: w.english,
    arabic: w.arabic,
    arabicAlt: w.arabicAlt,
    partOfSpeech: w.partOfSpeech,
    definition: w.definition,
    definitionAr: w.definitionAr,
    exampleEn: w.exampleEn,
    exampleAr: w.exampleAr,
    ipa: w.ipa,
    pronunciation: w.pronunciation,
    synonyms: w.synonyms,
    antonyms: w.antonyms,
    usageNote: w.usageNote,
    level: w.level,
    source: w.source,
    subjectLabel: subjectLabels[w.subject],
    status: w.progress?.status ?? null,
    progress: w.progress ? { EN_AR: box("EN_AR"), AR_EN: box("AR_EN") } : null,
  };
}
