"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import type { TermResult } from "@/lib/evaluate";
import type { KeyTerm, TranslationChoice } from "@/lib/content-types";
import { autoGrade } from "@/lib/grade-auto";
import { aiGrade, aiGradingEnabled } from "@/lib/grade-ai";
import type { Grade } from "@/lib/grade";
import { isLocale, type Locale } from "@/i18n/config";
import { languages } from "@/lib/labels";

// Errors are codes; the client shows them in the reader's language.
const submitSchema = z.object({
  exerciseId: z.string().min(1),
  translation: z.string().trim().min(1, "empty").max(4000, "tooLong"),
});

export type SubmitError = "empty" | "tooLong" | "missing";

export type SubmitResult =
  | {
      ok: true;
      attemptId: string;
      score: number;
      terms: TermResult[];
      /** The automatic grade, available at once. */
      grade: Grade;
      /** True when the client should ask for the AI grade next. */
      aiGrading: boolean;
    }
  | { ok: false; error: SubmitError };

export async function submitTranslation(input: { exerciseId: string; translation: string }): Promise<SubmitResult> {
  const user = await requireUser();
  const parsed = submitSchema.safeParse(input);
  if (!parsed.success) {
    const code = parsed.error.issues[0].message;
    return { ok: false, error: code === "tooLong" ? "tooLong" : code === "empty" ? "empty" : "missing" };
  }

  const exercise = await prisma.exercise.findUnique({
    where: { id: parsed.data.exerciseId },
    select: { id: true, slug: true, title: true, direction: true, suggestions: true, keyTerms: true, choices: true },
  });
  if (!exercise) return { ok: false, error: "missing" };

  const { terms, ...grade } = autoGrade({
    translation: parsed.data.translation,
    target: languages(exercise.direction).target,
    suggestions: exercise.suggestions,
    keyTerms: exercise.keyTerms as KeyTerm[],
    choices: exercise.choices as TranslationChoice[],
  });

  const [attempt] = await prisma.$transaction([
    prisma.attempt.create({
      data: {
        userId: user.id,
        exerciseId: exercise.id,
        translation: parsed.data.translation,
        termScore: terms.score,
        grade: grade.score,
        gradeSource: "AUTO",
        gradeDetail: grade.detail,
      },
      select: { id: true },
    }),
    prisma.activity.create({
      data: {
        userId: user.id,
        type: "EXERCISE_COMPLETED",
        label: exercise.title,
        href: `/lab/${exercise.slug}`,
      },
    }),
  ]);

  return { ok: true, attemptId: attempt.id, score: terms.score, terms: terms.results, grade, aiGrading: aiGradingEnabled() };
}

/** AI grades a learner may request per hour; each one is a paid API call. */
const AI_GRADES_PER_HOUR = 30;

export type AiGradeResult = { ok: true; grade: Grade } | { ok: false; reason: "unavailable" | "limit" | "missing" };

/** Grades a saved attempt with Claude and stores the result over the automatic grade. */
export async function gradeAttemptWithAI(input: { attemptId: string; locale: string }): Promise<AiGradeResult> {
  const user = await requireUser();
  const parsed = z.object({ attemptId: z.string().min(1), locale: z.string() }).safeParse(input);
  if (!parsed.success) return { ok: false, reason: "missing" };
  const locale: Locale = isLocale(parsed.data.locale) ? parsed.data.locale : "en";
  if (!aiGradingEnabled()) return { ok: false, reason: "unavailable" };

  const attempt = await prisma.attempt.findFirst({
    where: { id: parsed.data.attemptId, userId: user.id },
    select: {
      id: true,
      translation: true,
      exercise: {
        select: {
          direction: true,
          sourceText: true,
          brief: true,
          technique: true,
          suggestions: true,
          keyTerms: true,
          choices: true,
        },
      },
    },
  });
  if (!attempt) return { ok: false, reason: "missing" };

  const recent = await prisma.attempt.count({
    where: { userId: user.id, gradeSource: "AI", createdAt: { gte: new Date(Date.now() - 60 * 60 * 1000) } },
  });
  if (recent >= AI_GRADES_PER_HOUR) return { ok: false, reason: "limit" };

  const { exercise } = attempt;
  const grade = await aiGrade({
    translation: attempt.translation,
    ...languages(exercise.direction),
    sourceText: exercise.sourceText,
    brief: exercise.brief,
    technique: exercise.technique,
    suggestions: exercise.suggestions,
    keyTerms: exercise.keyTerms as KeyTerm[],
    choices: exercise.choices as TranslationChoice[],
    locale,
  });
  if (!grade) return { ok: false, reason: "unavailable" };

  await prisma.attempt.update({
    where: { id: attempt.id },
    data: { grade: grade.score, gradeSource: "AI", gradeDetail: grade.detail },
  });
  return { ok: true, grade };
}

export async function rateAttempt(input: { attemptId: string; rating: number }) {
  const user = await requireUser();
  const parsed = z.object({ attemptId: z.string().min(1), rating: z.number().int().min(1).max(3) }).safeParse(input);
  if (!parsed.success) return { ok: false as const };
  // updateMany scopes the write to the owner, so a learner cannot rate someone else's attempt.
  const { count } = await prisma.attempt.updateMany({
    where: { id: parsed.data.attemptId, userId: user.id },
    data: { selfRating: parsed.data.rating },
  });
  return { ok: count === 1 };
}
