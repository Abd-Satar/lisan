// The translation grade: shared by the graders, the server action and the review UI.

import type { Locale } from "@/i18n/config";

/**
 * What a translation is graded on. Each criterion is scored 1–5:
 * 1 seriously flawed, 2 weak, 3 acceptable, 4 good, 5 professional.
 */
export const CRITERIA = ["accuracy", "terminology", "language", "style"] as const;
export type Criterion = (typeof CRITERIA)[number];

/** Meaning matters most; register and style least. The weights add up to 1. */
export const WEIGHTS: Record<Criterion, number> = {
  accuracy: 0.4,
  language: 0.25,
  terminology: 0.2,
  style: 0.15,
};

/** Levels from lowest to highest, with the lowest overall score each one starts at. */
export const LEVELS = ["needsWork", "developing", "competent", "proficient", "professional"] as const;
export type Level = (typeof LEVELS)[number];
const LEVEL_FLOORS: Record<Level, number> = {
  needsWork: 0,
  developing: 30,
  competent: 50,
  proficient: 70,
  professional: 88,
};

export type CriterionScores = Record<Criterion, number>;

/** Written feedback from the AI grader, in the language of the interface it was asked from. */
export type GradeFeedback = {
  locale: Locale;
  summary: string;
  strengths: string[];
  improvements: string[];
  /** The learner's translation with the fewest changes that fix its problems; null when it needs none. */
  revision: string | null;
};

/** Observations from the automatic grader, as codes the interface translates. */
export type AutoNoteCode = "wrongScript" | "tooShort" | "tooLong" | "literal" | "missingTerms" | "closeToModel";
export type AutoNote = { code: AutoNoteCode; items?: string[] };

export type GradeSource = "ai" | "auto";

/** Stored in Attempt.gradeDetail. */
export type GradeDetail = {
  criteria: CriterionScores;
  feedback: GradeFeedback | null;
  notes: AutoNote[];
};

export type Grade = {
  source: GradeSource;
  /** 0–100. */
  score: number;
  level: Level;
  detail: GradeDetail;
};

export function clampCriterion(value: number): number {
  if (!Number.isFinite(value)) return 1;
  return Math.min(5, Math.max(1, Math.round(value)));
}

/**
 * The highest overall score each accuracy score allows. Fluent wording cannot make up
 * for lost meaning: a mistranslation stays at "Needs work" however well it reads.
 */
const ACCURACY_CAP: Record<number, number> = { 1: 29, 2: 49, 3: 87, 4: 100, 5: 100 };

/** Weighted mean of the criteria, mapped from the 1–5 scale onto 0–100, capped by accuracy. */
export function overallScore(criteria: CriterionScores): number {
  const mean = CRITERIA.reduce((sum, c) => sum + WEIGHTS[c] * clampCriterion(criteria[c]), 0);
  const score = Math.round(((mean - 1) / 4) * 100);
  return Math.min(score, ACCURACY_CAP[clampCriterion(criteria.accuracy)]);
}

export function levelOf(score: number): Level {
  let level: Level = LEVELS[0];
  for (const l of LEVELS) if (score >= LEVEL_FLOORS[l]) level = l;
  return level;
}

export function makeGrade(source: GradeSource, detail: GradeDetail): Grade {
  const criteria = Object.fromEntries(CRITERIA.map((c) => [c, clampCriterion(detail.criteria[c])])) as CriterionScores;
  const score = overallScore(criteria);
  return { source, score, level: levelOf(score), detail: { ...detail, criteria } };
}
