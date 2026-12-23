import type { Difficulty, Direction, Subject } from "@/generated/prisma/enums";

// Values and URL slugs only. Display names live in the dictionaries (src/i18n/dictionaries).

export const DIRECTIONS: { value: Direction; slug: string }[] = [
  { value: "EN_AR", slug: "en-ar" },
  { value: "AR_EN", slug: "ar-en" },
];

export const DIFFICULTIES: { value: Difficulty; slug: string }[] = [
  { value: "BEGINNER", slug: "beginner" },
  { value: "INTERMEDIATE", slug: "intermediate" },
  { value: "ADVANCED", slug: "advanced" },
];

export const SUBJECTS: { value: Subject; slug: string }[] = [
  { value: "GENERAL", slug: "general" },
  { value: "LITERATURE", slug: "literature" },
  { value: "MEDIA", slug: "media" },
  { value: "BUSINESS", slug: "business" },
  { value: "ACADEMIC", slug: "academic" },
  { value: "SCIENTIFIC", slug: "scientific" },
  { value: "CULTURAL", slug: "cultural" },
];

/** The language of the text the learner reads, and of the text they write. */
export function languages(direction: Direction) {
  return direction === "EN_AR"
    ? { source: "en" as const, target: "ar" as const }
    : { source: "ar" as const, target: "en" as const };
}
