import "server-only";
import { prisma } from "@/lib/prisma";
import { cacheLife } from "next/cache";
import type { Prisma } from "@/generated/prisma/client";
import { Subject as SubjectEnum } from "@/generated/prisma/enums";
import type { Difficulty, Direction, Subject } from "@/generated/prisma/enums";
import { computeStreak, dayKey, lastNDays, localHour, DEFAULT_TIMEZONE } from "@/lib/dates";
import { separateSameWord } from "@/lib/leitner";
import { WORDS_PER_PAGE, compareForQuery, normalizeQuery } from "@/lib/word-search";

// ───────────────────────────── Profile ─────────────────────────────

export async function getProfile(userId: string) {
  const user = await prisma.user.findUniqueOrThrow({
    where: { id: userId },
    select: { id: true, name: true, email: true, dailyGoal: true, level: true, timezone: true, createdAt: true },
  });
  return { ...user, timezone: user.timezone || DEFAULT_TIMEZONE };
}

// ───────────────────────────── Dashboard ─────────────────────────────

const exerciseCard = {
  id: true,
  slug: true,
  title: true,
  titleAr: true,
  direction: true,
  difficulty: true,
  subject: true,
  sourceText: true,
  technique: true,
  techniqueAr: true,
  estimatedMinutes: true,
} as const;

/** The same challenge for every learner on a given day, chosen by hashing the date. */
async function getDailyChallenge(today: string) {
  const all = await prisma.exercise.findMany({ select: exerciseCard, orderBy: { slug: "asc" } });
  if (all.length === 0) return null;
  let hash = 0;
  for (const ch of today) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return all[hash % all.length];
}

export async function getDashboard(userId: string) {
  const profile = await getProfile(userId);
  const tz = profile.timezone;
  const now = new Date();
  const today = dayKey(now, tz);
  const since = new Date(now.getTime() - 400 * 86_400_000);

  const [activities, attemptTotal, completedExerciseIds, wordGroups, recent] = await Promise.all([
    prisma.activity.findMany({
      where: { userId, createdAt: { gte: since } },
      select: { type: true, createdAt: true },
    }),
    prisma.attempt.count({ where: { userId } }),
    prisma.attempt.findMany({ where: { userId }, select: { exerciseId: true }, distinct: ["exerciseId"] }),
    prisma.userWord.groupBy({ by: ["status"], where: { userId }, _count: true }),
    prisma.activity.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 6 }),
  ]);

  const activeDays = new Set(activities.map((a) => dayKey(a.createdAt, tz)));
  const week = lastNDays(7, tz, now).map((key) => ({ key, exercises: 0, reviews: 0 }));
  const byKey = new Map(week.map((d) => [d.key, d]));
  let todayExercises = 0;
  for (const a of activities) {
    const key = dayKey(a.createdAt, tz);
    const bucket = byKey.get(key);
    if (a.type === "EXERCISE_COMPLETED") {
      if (key === today) todayExercises += 1;
      if (bucket) bucket.exercises += 1;
    } else if (a.type === "WORD_REVIEWED" && bucket) {
      bucket.reviews += 1;
    }
  }

  const done = new Set(completedExerciseIds.map((a) => a.exerciseId));
  const levelOrder: Difficulty[] = ["BEGINNER", "INTERMEDIATE", "ADVANCED"];
  const atOrAbove = levelOrder.slice(levelOrder.indexOf(profile.level));
  const candidates = await prisma.exercise.findMany({
    where: { id: { notIn: [...done] }, difficulty: { in: atOrAbove } },
    select: exerciseCard,
    orderBy: [{ difficulty: "asc" }, { estimatedMinutes: "asc" }],
    take: 12,
  });
  // Mix directions so recommendations train both ways.
  const recommended = [
    ...candidates.filter((e) => e.direction === "EN_AR").slice(0, 2),
    ...candidates.filter((e) => e.direction === "AR_EN").slice(0, 2),
  ].slice(0, 3);

  const count = (status: "LEARNING" | "MASTERED") => wordGroups.find((g) => g.status === status)?._count ?? 0;
  const challenge = await getDailyChallenge(today);
  const hour = localHour(tz, now);

  // Exercise activities link to /lab/<slug>; look up their titles so each language shows its own.
  const slugs = recent.flatMap((a) => (a.type === "EXERCISE_COMPLETED" && a.href?.startsWith("/lab/") ? [a.href.slice(5)] : []));
  const titles = slugs.length
    ? await prisma.exercise.findMany({ where: { slug: { in: slugs } }, select: { slug: true, title: true, titleAr: true } })
    : [];
  const titleBySlug = new Map(titles.map((e) => [e.slug, e]));

  return {
    profile,
    greeting: (hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening") as "morning" | "afternoon" | "evening",
    goal: { done: todayExercises, target: profile.dailyGoal },
    streak: computeStreak(activeDays, tz, now),
    practisedToday: activeDays.has(today),
    totals: {
      attempts: attemptTotal,
      exercises: done.size,
      wordsMastered: count("MASTERED"),
      wordsLearning: count("LEARNING"),
    },
    week,
    challenge,
    challengeDone: challenge ? done.has(challenge.id) : false,
    recommended,
    recent: recent.map((a) => ({
      ...a,
      exercise: a.href?.startsWith("/lab/") ? (titleBySlug.get(a.href.slice(5)) ?? null) : null,
    })),
  };
}

// ───────────────────────────── Translation Lab ─────────────────────────────

export type LabFilters = { direction?: Direction; difficulty?: Difficulty; subject?: Subject };

export async function listExercises(userId: string, filters: LabFilters) {
  const [exercises, attempts] = await Promise.all([
    prisma.exercise.findMany({
      where: filters,
      select: exerciseCard,
      orderBy: [{ difficulty: "asc" }, { subject: "asc" }, { title: "asc" }],
    }),
    prisma.attempt.findMany({ where: { userId }, select: { exerciseId: true }, distinct: ["exerciseId"] }),
  ]);
  const done = new Set(attempts.map((a) => a.exerciseId));
  return exercises.map((e) => ({ ...e, completed: done.has(e.id) }));
}

export async function getExercise(slug: string) {
  return prisma.exercise.findUnique({ where: { slug } });
}

export async function getAttemptStats(userId: string, exerciseId: string) {
  const [count, last] = await Promise.all([
    prisma.attempt.count({ where: { userId, exerciseId } }),
    prisma.attempt.findFirst({
      where: { userId, exerciseId },
      orderBy: { createdAt: "desc" },
      select: { translation: true, termScore: true, createdAt: true },
    }),
  ]);
  return { count, last };
}

/** The next exercise in the same direction that the learner has not completed. */
export async function getNextExercise(userId: string, current: { id: string; direction: Direction }) {
  const done = await prisma.attempt.findMany({ where: { userId }, select: { exerciseId: true }, distinct: ["exerciseId"] });
  return prisma.exercise.findFirst({
    where: { direction: current.direction, id: { notIn: [current.id, ...done.map((d) => d.exerciseId)] } },
    orderBy: [{ difficulty: "asc" }, { title: "asc" }],
    select: { slug: true, title: true, titleAr: true },
  });
}

// ───────────────────────────── Vocabulary ─────────────────────────────

export type WordFilters = { level?: Difficulty; subject?: Subject; q?: string; mine?: boolean };

/**
 * One page of the word bank. Without a search, the LISAN team's entries come first, then easier
 * words, alphabetically; with one, the best matches come first (see compareForQuery).
 */
export async function listWords(userId: string, filters: WordFilters, page = 1) {
  const q = normalizeQuery(filters.q);
  const where: Prisma.WordWhereInput = {
    level: filters.level,
    subject: filters.subject,
    ...(q
      ? {
          OR: [
            { english: { contains: q, mode: "insensitive" } },
            { arabic: { contains: q } },
            { arabicAlt: { has: q } },
            { definition: { contains: q, mode: "insensitive" } },
          ],
        }
      : {}),
    ...(filters.mine ? { learners: { some: { userId } } } : {}),
  };
  const include = {
    learners: {
      where: { userId },
      select: { status: true, reviews: { select: { direction: true, box: true } } },
    },
  } satisfies Prisma.WordInclude;

  let total: number;
  let ids: string[] | null = null;
  if (q) {
    // Rank every match (a few thousand rows at most, light columns), then load one page in full.
    const matches = await prisma.word.findMany({
      where,
      select: { id: true, english: true, arabic: true, arabicAlt: true, source: true, level: true },
    });
    total = matches.length;
    ids = matches.sort(compareForQuery(q)).map((m) => m.id);
  } else {
    total = await prisma.word.count({ where });
  }

  const pageCount = Math.max(1, Math.ceil(total / WORDS_PER_PAGE));
  const current = Math.min(page, pageCount);
  const skip = (current - 1) * WORDS_PER_PAGE;

  let words;
  if (ids) {
    const pageIds = ids.slice(skip, skip + WORDS_PER_PAGE);
    const rows = await prisma.word.findMany({ where: { id: { in: pageIds } }, include });
    const byId = new Map(rows.map((r) => [r.id, r]));
    words = pageIds.map((id) => byId.get(id)!).filter(Boolean);
  } else {
    words = await prisma.word.findMany({
      where,
      include,
      orderBy: [{ source: "asc" }, { level: "asc" }, { english: "asc" }],
      skip,
      take: WORDS_PER_PAGE,
    });
  }

  return {
    words: words.map(({ learners, ...word }) => ({ ...word, progress: learners[0] ?? null })),
    total,
    page: current,
    pageCount,
  };
}

export type FieldWord = { en: string; ar: string };

/**
 * A random sample of the word bank for each field, for the landing page. Cached for an hour, so
 * the page stays static and the sample changes through the day.
 * Null when the database is unavailable, e.g. during a build without one: the page then uses its
 * built-in examples.
 */
export async function getFieldWordSamples(perField = 24): Promise<Record<Subject, FieldWord[]> | null> {
  "use cache";
  try {
    const subjects = Object.values(SubjectEnum);
    const samples = await Promise.all(
      subjects.map(
        (subject) => prisma.$queryRaw<FieldWord[]>`
          SELECT english AS en, arabic AS ar FROM word
          WHERE subject = ${subject}::"Subject" AND length(english) <= 22
          ORDER BY random() LIMIT ${perField}`,
      ),
    );
    if (samples.some((list) => list.length < 3)) {
      cacheLife("minutes");
      return null;
    }
    cacheLife("hours");
    return Object.fromEntries(subjects.map((subject, i) => [subject, samples[i]])) as Record<Subject, FieldWord[]>;
  } catch (error) {
    console.error("Could not sample the word bank for the landing page", error);
    cacheLife("minutes");
    return null;
  }
}

/** Saved and mastered words, and the cards due now in each direction. */
export async function getVocabularySummary(userId: string) {
  const now = new Date();
  const [saved, mastered, dueGroups, total] = await Promise.all([
    prisma.userWord.count({ where: { userId } }),
    prisma.userWord.count({ where: { userId, status: "MASTERED" } }),
    prisma.wordReview.groupBy({ by: ["direction"], where: { userId, dueAt: { lte: now } }, _count: true }),
    prisma.word.count(),
  ]);
  const dueIn = (d: Direction) => dueGroups.find((g) => g.direction === d)?._count ?? 0;
  return { saved, mastered, due: { EN_AR: dueIn("EN_AR"), AR_EN: dueIn("AR_EN") }, total };
}

/** Cards due now in the given directions, weakest first. Each card is one word in one direction. */
export async function getReviewQueue(userId: string, directions: Direction[], limit = 20) {
  const items = await prisma.wordReview.findMany({
    where: { userId, direction: { in: directions }, dueAt: { lte: new Date() } },
    include: { userWord: { select: { word: true } } },
    orderBy: [{ box: "asc" }, { dueAt: "asc" }],
    take: limit,
  });
  return separateSameWord(items.map((i) => ({ ...i.userWord.word, box: i.box, direction: i.direction })));
}

// ───────────────────────────── Translator ─────────────────────────────

/**
 * Word-bank entries for a word or short phrase: the headword itself, then headwords that start
 * with it, in the language of the source text.
 */
export async function lookupWords(userId: string, query: string, direction: Direction, limit = 3) {
  const q = normalizeQuery(query);
  if (!q) return [];
  const where: Prisma.WordWhereInput =
    direction === "EN_AR"
      ? { english: { startsWith: q, mode: "insensitive" } }
      : { OR: [{ arabic: { startsWith: q } }, { arabicAlt: { has: q } }] };
  const matches = await prisma.word.findMany({
    where,
    include: {
      learners: {
        where: { userId },
        select: { status: true, reviews: { select: { direction: true, box: true } } },
      },
    },
    take: 50,
  });
  return matches
    .sort(compareForQuery(q))
    .slice(0, limit)
    .map(({ learners, ...word }) => ({ ...word, progress: learners[0] ?? null }));
}

/** The learner's most recent translations, newest first. */
export async function listTranslations(userId: string, limit = 10) {
  return prisma.translation.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: limit,
    select: {
      id: true,
      direction: true,
      sourceText: true,
      translation: true,
      alternatives: true,
      notes: true,
      notesLocale: true,
      createdAt: true,
    },
  });
}
