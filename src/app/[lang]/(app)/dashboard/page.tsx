import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpenText, Check, Flame, Languages, PenLine, Sparkles, Target } from "lucide-react";
import { requireUser } from "@/lib/session";
import { getDashboard } from "@/lib/data";
import { relativeTime, weekdayShort, dayKey } from "@/lib/dates";
import { languages } from "@/lib/labels";
import { localized } from "@/lib/localize";
import { BidiText } from "@/components/bidi-text";
import { DifficultyMeter } from "@/components/difficulty-meter";
import { DirectionBadge, ExerciseCard } from "@/components/exercise-card";
import { ProgressRing } from "@/components/progress-ring";
import { WeeklyChart } from "@/components/weekly-chart";
import { intlLocale } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { cn } from "@/lib/cn";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.meta.dashboard };
}

const ACTIVITY_ICON = {
  EXERCISE_COMPLETED: PenLine,
  WORD_SAVED: BookOpenText,
  WORD_REVIEWED: Sparkles,
} as const;

export default async function DashboardPage() {
  const [user, i18n] = await Promise.all([requireUser(), getI18n()]);
  const { t, alt, altLocale, p, f, href, locale, dir } = i18n;
  const data = await getDashboard(user.id);
  const firstName = data.profile.name.split(" ")[0];
  const today = dayKey(new Date(), data.profile.timezone);
  const tag = intlLocale(locale);
  const dateLabel = new Intl.DateTimeFormat(tag, {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: data.profile.timezone,
  }).format(new Date());
  const goalMet = data.goal.done >= data.goal.target;
  const week = data.week.map((d) => ({ ...d, label: weekdayShort(d.key, tag), isToday: d.key === today }));
  const remaining = data.goal.target - data.goal.done;
  const now = new Date();

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Welcome */}
      <header className="animate-rise">
        <p className="eyebrow">{dateLabel}</p>
        <h1 className="mt-2 font-display text-[2.1rem] leading-tight font-medium tracking-tight sm:text-5xl">
          {f(t.dashboard.greetingLine, { greeting: t.dashboard.greeting[data.greeting], name: firstName })}
          {/* The accent sets its own direction, so the gap goes on the page's start side by hand. */}
          <span
            lang={altLocale}
            dir={altLocale === "ar" ? "rtl" : "ltr"}
            className={cn(
              "inline-block align-middle text-xl text-accent sm:text-2xl",
              dir === "rtl" ? "mr-3" : "ml-3",
              altLocale === "en" && "italic",
            )}
          >
            {alt.dashboard.greeting[data.greeting]}
          </span>
        </h1>
        <p className="mt-2 max-w-xl text-muted">{goalMet ? t.dashboard.goalMet : p(t.dashboard.goalRemaining, remaining)}</p>
      </header>

      <div className="grid gap-4 lg:grid-cols-3 lg:gap-6">
        {/* Daily challenge */}
        {data.challenge && (
          <section
            aria-labelledby="challenge-title"
            className="relative animate-rise overflow-hidden rounded-[var(--radius-card)] bg-panel p-6 text-cream-100 sm:p-8 lg:col-span-2"
          >
            <div aria-hidden className="pointer-events-none absolute -top-10 -end-6 font-naskh text-[11rem] leading-none text-white/[0.04] select-none">
              ترجم
            </div>
            <div className="relative flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-teal-200 uppercase">
                <Sparkles className="size-3.5" aria-hidden /> {t.dashboard.challenge}
              </span>
              <DirectionBadge direction={data.challenge.direction} tone="dark" />
            </div>
            <h2 id="challenge-title" className="relative mt-4 text-sm text-navy-300">
              {localized(locale, data.challenge.title, data.challenge.titleAr)} · {t.labels.subjects[data.challenge.subject]} ·{" "}
              <DifficultyMeter
                difficulty={data.challenge.difficulty}
                label={t.labels.difficulties[data.challenge.difficulty]}
                className="text-navy-300"
              />
            </h2>
            <BidiText
              lang={languages(data.challenge.direction).source}
              as="blockquote"
              className={cn(
                "relative mt-3 max-w-2xl text-cream-50",
                languages(data.challenge.direction).source === "ar"
                  ? "text-2xl leading-[1.9] sm:text-[1.7rem]"
                  : "text-2xl leading-snug sm:text-[1.75rem]",
              )}
            >
              {data.challenge.sourceText}
            </BidiText>
            <div className="relative mt-6 flex flex-wrap items-center gap-3">
              <Link href={href(`/lab/${data.challenge.slug}`)} className="btn btn-on-dark">
                {data.challengeDone ? t.dashboard.translateAgain : t.dashboard.translateNow}
                <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />
              </Link>
              {data.challengeDone && (
                <span className="inline-flex items-center gap-1.5 text-sm text-teal-200">
                  <Check className="size-4" aria-hidden /> {t.dashboard.completed}
                </span>
              )}
              <span className="text-sm text-navy-300">
                {f(t.dashboard.technique, { technique: localized(locale, data.challenge.technique, data.challenge.techniqueAr) })}
              </span>
            </div>
          </section>
        )}

        {/* Daily goal + streak */}
        <section aria-labelledby="goal-title" className="card animate-rise p-6 [animation-delay:60ms]">
          <div className="flex items-center justify-between">
            <h2 id="goal-title" className="inline-flex items-center gap-2 font-semibold">
              <Target className="size-4 text-accent" aria-hidden /> {t.dashboard.dailyGoal}
            </h2>
            <Link href={href("/profile")} className="text-xs font-medium text-muted underline-offset-4 hover:text-ink hover:underline">
              {t.dashboard.edit}
            </Link>
          </div>
          <div className="mt-5 flex items-center gap-5">
            <ProgressRing
              value={data.goal.done}
              max={data.goal.target}
              label={f(t.dashboard.ringLabel, { value: data.goal.done, max: data.goal.target })}
              ofLabel={f(t.dashboard.ringOf, { max: data.goal.target })}
            />
            <p className="text-sm text-muted">
              {goalMet ? (
                <span className="font-semibold text-accent">{t.dashboard.goalReached}</span>
              ) : (
                p(t.dashboard.goalHint, data.goal.target)
              )}
            </p>
          </div>
          <div className="mt-6 flex items-center gap-4 rounded-2xl bg-canvas p-4">
            <span
              className={cn(
                "flex size-11 items-center justify-center rounded-full",
                data.practisedToday ? "bg-amber-600 text-white" : "bg-sunken text-warn",
              )}
            >
              <Flame className="size-5" aria-hidden />
            </span>
            <div>
              <p className="font-display text-2xl leading-none font-semibold">{p(t.dashboard.streakDays, data.streak)}</p>
              <p className="mt-1 text-xs text-muted">
                {data.practisedToday
                  ? t.dashboard.streakToday
                  : data.streak > 0
                    ? t.dashboard.streakKeep
                    : t.dashboard.streakStart}
              </p>
            </div>
          </div>
        </section>

        {/* Weekly progress */}
        <section aria-labelledby="week-title" className="card animate-rise p-6 [animation-delay:120ms] lg:col-span-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="week-title" className="font-semibold">
              {t.dashboard.weekly}
            </h2>
            <p className="text-sm text-muted">
              {p(t.dashboard.weekExercises, week.reduce((n, d) => n + d.exercises, 0))} ·{" "}
              {p(t.dashboard.weekReviews, week.reduce((n, d) => n + d.reviews, 0))}
            </p>
          </div>
          <div className="mt-4">
            <WeeklyChart days={week} />
          </div>
        </section>

        {/* Totals */}
        <section aria-label={t.dashboard.totals} className="grid animate-rise grid-cols-2 gap-4 [animation-delay:180ms] lg:grid-cols-1">
          <StatTile
            icon={<Languages className="size-4" aria-hidden />}
            value={data.totals.exercises}
            label={t.dashboard.exercisesCompleted}
            detail={p(t.dashboard.translationsSubmitted, data.totals.attempts)}
          />
          <StatTile
            icon={<BookOpenText className="size-4" aria-hidden />}
            value={data.totals.wordsMastered}
            label={t.dashboard.wordsMastered}
            detail={f(t.dashboard.stillLearning, { count: data.totals.wordsLearning })}
            href={href("/vocabulary/review")}
          />
        </section>

        {/* Recommended */}
        <section aria-labelledby="rec-title" className="lg:col-span-2">
          <div className="flex items-baseline justify-between">
            <h2 id="rec-title" className="font-display text-2xl font-medium">
              {t.dashboard.recommended}
            </h2>
            <Link href={href("/lab")} className="text-sm font-medium text-accent underline-offset-4 hover:underline">
              {t.dashboard.allExercises}
            </Link>
          </div>
          {data.recommended.length > 0 ? (
            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {data.recommended.map((e) => (
                <ExerciseCard key={e.slug} exercise={e} />
              ))}
            </div>
          ) : (
            <div className="card mt-4 p-6 text-muted">
              {t.dashboard.allDoneBefore}{" "}
              <Link href={href("/profile")} className="font-medium text-accent underline">
                {t.dashboard.allDoneLink}
              </Link>{" "}
              {t.dashboard.allDoneAfter}
            </div>
          )}
        </section>

        {/* Recent activity */}
        <section aria-labelledby="recent-title">
          <h2 id="recent-title" className="font-display text-2xl font-medium">
            {t.dashboard.recent}
          </h2>
          <div className="card mt-4 p-2">
            {data.recent.length === 0 ? (
              <p className="p-4 text-sm text-muted">{t.dashboard.recentEmpty}</p>
            ) : (
              <ul>
                {data.recent.map((a) => {
                  const Icon = ACTIVITY_ICON[a.type];
                  const body = (
                    <>
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-canvas text-accent">
                        <Icon className="size-4" aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1 truncate text-sm">
                        {f(t.dashboard.activity[a.type], {
                          label: a.exercise ? localized(locale, a.exercise.title, a.exercise.titleAr) : a.label,
                        })}
                      </span>
                      <span className="shrink-0 text-xs text-subtle">{relativeTime(a.createdAt, now, tag)}</span>
                    </>
                  );
                  return (
                    <li key={a.id}>
                      {a.href ? (
                        <Link href={href(a.href)} className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-canvas">
                          {body}
                        </Link>
                      ) : (
                        <div className="flex items-center gap-3 p-3">{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function StatTile({
  icon,
  value,
  label,
  detail,
  href,
}: {
  icon: React.ReactNode;
  value: number;
  label: string;
  detail: string;
  href?: string;
}) {
  const content = (
    <>
      <span className="flex size-8 items-center justify-center rounded-full bg-accent-soft text-accent">{icon}</span>
      <p className="mt-4 font-display text-4xl leading-none font-semibold">{value}</p>
      <p className="mt-2 text-sm font-medium">{label}</p>
      <p className="mt-0.5 text-xs text-muted">{detail}</p>
    </>
  );
  return href ? (
    <Link href={href} className="card block p-5 transition-colors hover:border-line-strong">
      {content}
    </Link>
  ) : (
    <div className="card p-5">{content}</div>
  );
}
