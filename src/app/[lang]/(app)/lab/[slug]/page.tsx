import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, Clock } from "lucide-react";
import { requireUser } from "@/lib/session";
import { getAttemptStats, getExercise, getNextExercise } from "@/lib/data";
import type { TranslationChoice } from "@/lib/content-types";
import { localized } from "@/lib/localize";
import { DifficultyMeter } from "@/components/difficulty-meter";
import { DirectionBadge } from "@/components/exercise-card";
import { getI18n } from "@/i18n/server";
import { ExerciseWorkspace } from "./workspace";

export async function generateMetadata({ params }: PageProps<"/[lang]/lab/[slug]">): Promise<Metadata> {
  const [{ t, locale }, exercise] = await Promise.all([getI18n(), getExercise((await params).slug)]);
  return { title: exercise ? localized(locale, exercise.title, exercise.titleAr) : t.meta.exercise };
}

export default async function ExercisePage({ params }: PageProps<"/[lang]/lab/[slug]">) {
  const [user, i18n] = await Promise.all([requireUser(), getI18n()]);
  const { t, alt, p, href, locale } = i18n;
  const exercise = await getExercise((await params).slug);
  if (!exercise) notFound();

  const [stats, next] = await Promise.all([getAttemptStats(user.id, exercise.id), getNextExercise(user.id, exercise)]);

  return (
    <div>
      <Link href={href("/lab")} className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-ink">
        <ChevronLeft className="size-4 rtl:rotate-180" aria-hidden /> {t.lab.back}
      </Link>

      <header className="mt-4 animate-rise">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
          <DirectionBadge direction={exercise.direction} />
          <DifficultyMeter difficulty={exercise.difficulty} label={t.labels.difficulties[exercise.difficulty]} />
          <span aria-hidden className="text-faint">
            •
          </span>
          <span>{t.labels.subjects[exercise.subject]}</span>
          <span aria-hidden className="text-faint">
            •
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" aria-hidden /> {p(t.common.minutes, exercise.estimatedMinutes)}
          </span>
        </div>
        <h1 className="mt-3 font-display text-3xl font-medium tracking-tight sm:text-4xl">
          {localized(locale, exercise.title, exercise.titleAr)}
        </h1>
        {stats.count > 0 && <p className="mt-2 text-sm text-muted">{p(t.lab.attempts, stats.count)}</p>}
      </header>

      <ExerciseWorkspace
        exercise={{
          id: exercise.id,
          slug: exercise.slug,
          direction: exercise.direction,
          brief: localized(locale, exercise.brief, exercise.briefAr),
          technique: localized(locale, exercise.technique, exercise.techniqueAr),
          sourceText: exercise.sourceText,
          suggestions: exercise.suggestions,
          choices: exercise.choices as TranslationChoice[],
        }}
        next={next ? { slug: next.slug, title: localized(locale, next.title, next.titleAr) } : null}
        reviewAccent={alt.workspace.review}
      />
    </div>
  );
}
