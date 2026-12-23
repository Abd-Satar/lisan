import Link from "next/link";
import { ArrowRight, Check, Clock } from "lucide-react";
import type { Difficulty, Direction, Subject } from "@/generated/prisma/enums";
import { BidiText } from "@/components/bidi-text";
import { DifficultyMeter } from "@/components/difficulty-meter";
import { getI18n } from "@/i18n/server";
import { languages } from "@/lib/labels";
import { localized } from "@/lib/localize";
import { cn } from "@/lib/cn";

export type ExerciseSummary = {
  slug: string;
  title: string;
  titleAr: string;
  direction: Direction;
  difficulty: Difficulty;
  subject: Subject;
  sourceText: string;
  technique: string;
  techniqueAr: string;
  estimatedMinutes: number;
  completed?: boolean;
};

/** "EN → AR". In the Arabic interface the row and the arrow mirror, so it still reads from source to target. */
export async function DirectionBadge({ direction, tone = "light" }: { direction: Direction; tone?: "light" | "dark" }) {
  const { t } = await getI18n();
  const { source, target } = languages(direction);
  return (
    <span
      title={t.labels.directions[direction]}
      className={cn(
        "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[0.7rem] font-bold tracking-wider",
        tone === "light" ? "bg-strong text-on-strong" : "bg-cream-100 text-navy-900",
      )}
    >
      {t.labels.directionCodes[source]}
      <ArrowRight className="size-3 rtl:-scale-x-100" aria-label={t.common.to} />
      {t.labels.directionCodes[target]}
    </span>
  );
}

export async function ExerciseCard({ exercise, className }: { exercise: ExerciseSummary; className?: string }) {
  const { t, p, locale, href } = await getI18n();
  const { source } = languages(exercise.direction);
  return (
    <Link
      href={href(`/lab/${exercise.slug}`)}
      className={cn(
        "card group flex flex-col p-5 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-[0_12px_32px_-18px_rgba(20,36,58,0.35)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <DirectionBadge direction={exercise.direction} />
        {exercise.completed ? (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
            <Check className="size-3.5" strokeWidth={2.5} aria-hidden /> {t.common.done}
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-xs text-muted">
            <Clock className="size-3.5" aria-hidden /> {p(t.common.minutes, exercise.estimatedMinutes)}
          </span>
        )}
      </div>
      <h3 className="mt-4 text-[1.05rem] font-semibold leading-snug">{localized(locale, exercise.title, exercise.titleAr)}</h3>
      <BidiText
        lang={source}
        className={cn(
          "mt-2 line-clamp-2 text-muted",
          source === "ar" ? "text-[1.05rem] leading-[1.85]" : "text-[1.02rem] leading-relaxed italic",
        )}
      >
        {exercise.sourceText}
      </BidiText>
      <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-4 text-xs text-muted">
        <DifficultyMeter difficulty={exercise.difficulty} label={t.labels.difficulties[exercise.difficulty]} />
        <span aria-hidden className="text-faint">
          •
        </span>
        <span>{t.labels.subjects[exercise.subject]}</span>
      </div>
      <p className="mt-1.5 text-xs font-medium text-accent">{localized(locale, exercise.technique, exercise.techniqueAr)}</p>
    </Link>
  );
}
