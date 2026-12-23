import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { requireUser } from "@/lib/session";
import { listExercises } from "@/lib/data";
import { DIFFICULTIES, DIRECTIONS, SUBJECTS } from "@/lib/labels";
import { ExerciseCard } from "@/components/exercise-card";
import { getI18n } from "@/i18n/server";
import { cn } from "@/lib/cn";
import { shuffle } from "@/lib/shuffle";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.meta.lab };
}

type Search = { dir?: string; level?: string; subject?: string };

function hrefWith(base: string, current: Search, key: keyof Search, value?: string) {
  const params = new URLSearchParams();
  const next = { ...current, [key]: value };
  for (const [k, v] of Object.entries(next)) if (v) params.set(k, v);
  const qs = params.toString();
  return qs ? `${base}?${qs}` : base;
}

function FilterRow({
  base,
  label,
  allLabel,
  param,
  options,
  current,
}: {
  base: string;
  label: string;
  allLabel: string;
  param: keyof Search;
  options: { slug: string; label: string }[];
  current: Search;
}) {
  const selected = current[param];
  const item = (slug: string | undefined, text: string) => {
    const active = selected === slug;
    return (
      <Link
        key={slug ?? "all"}
        href={hrefWith(base, current, param, slug)}
        scroll={false}
        aria-current={active ? "true" : undefined}
        className={cn(
          "shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
          active
            ? "border-strong bg-strong text-on-strong"
            : "border-line bg-surface text-muted hover:border-line-strong hover:text-ink",
        )}
      >
        {text}
      </Link>
    );
  };
  return (
    <div className="flex items-center gap-3">
      <span className="w-20 shrink-0 text-xs font-semibold tracking-wider text-subtle uppercase">{label}</span>
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
        {item(undefined, allLabel)}
        {options.map((o) => item(o.slug, o.label))}
      </div>
    </div>
  );
}

export default async function LabPage({ searchParams }: { searchParams: Promise<Search> }) {
  const [user, { t, alt, p, f, href }] = await Promise.all([requireUser(), getI18n()]);
  const search = await searchParams;
  const current: Search = {
    dir: DIRECTIONS.some((d) => d.slug === search.dir) ? search.dir : undefined,
    level: DIFFICULTIES.some((d) => d.slug === search.level) ? search.level : undefined,
    subject: SUBJECTS.some((s) => s.slug === search.subject) ? search.subject : undefined,
  };

  // A new order on every visit, so learners meet the exercises in a different sequence each time.
  await connection();
  const exercises = shuffle(await listExercises(user.id, {
    direction: DIRECTIONS.find((d) => d.slug === current.dir)?.value,
    difficulty: DIFFICULTIES.find((d) => d.slug === current.level)?.value,
    subject: SUBJECTS.find((s) => s.slug === current.subject)?.value,
  }));
  const completed = exercises.filter((e) => e.completed).length;
  const base = href("/lab");
  const row = { base, current, allLabel: t.common.all };

  return (
    <div>
      <header className="animate-rise">
        <p className="eyebrow">
          {t.meta.lab} · {alt.meta.lab}
        </p>
        <h1 className="mt-2 font-display text-4xl font-medium tracking-tight sm:text-5xl">{t.lab.title}</h1>
        <p className="mt-3 max-w-2xl text-muted">{t.lab.intro}</p>
      </header>

      <div className="card mt-6 space-y-3 p-4 sm:p-5">
        <FilterRow
          {...row}
          label={t.lab.direction}
          param="dir"
          options={DIRECTIONS.map((d) => ({ slug: d.slug, label: t.labels.directions[d.value] }))}
        />
        <FilterRow
          {...row}
          label={t.lab.level}
          param="level"
          options={DIFFICULTIES.map((d) => ({ slug: d.slug, label: t.labels.difficulties[d.value] }))}
        />
        <FilterRow
          {...row}
          label={t.lab.subject}
          param="subject"
          options={SUBJECTS.map((s) => ({ slug: s.slug, label: t.labels.subjects[s.value] }))}
        />
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {p(t.lab.count, exercises.length)}
        {exercises.length > 0 && ` · ${f(t.lab.completed, { count: completed })}`}
      </p>

      {exercises.length > 0 ? (
        <div className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {exercises.map((e) => (
            <ExerciseCard key={e.slug} exercise={e} />
          ))}
        </div>
      ) : (
        <div className="card mt-3 p-8 text-center">
          <p className="font-medium">{t.lab.empty}</p>
          <Link href={base} className="btn btn-secondary mt-4">
            {t.lab.clear}
          </Link>
        </div>
      )}
    </div>
  );
}
