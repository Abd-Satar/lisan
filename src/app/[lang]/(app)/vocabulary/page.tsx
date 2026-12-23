import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { ArrowRight, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { requireUser } from "@/lib/session";
import { getVocabularySummary, listWords } from "@/lib/data";
import { DIFFICULTIES, SUBJECTS } from "@/lib/labels";
import { getI18n } from "@/i18n/server";
import { cn } from "@/lib/cn";
import { REVIEW_DIRECTION_COOKIE, directionsFor, resolveReviewDirection } from "@/lib/review-direction";
import { normalizeQuery, parsePage } from "@/lib/word-search";
import { toWordView } from "@/lib/word-view";
import { WordCard } from "./word-card";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.meta.vocabulary };
}

type Search = { level?: string; subject?: string; q?: string; mine?: string; page?: string };

const LICENCE_URL = "https://creativecommons.org/licenses/by-sa/4.0/";

export default async function VocabularyPage({ searchParams }: { searchParams: Promise<Search> }) {
  const [user, { t, alt, p, f, n, href }, jar] = await Promise.all([requireUser(), getI18n(), cookies()]);
  // Due counts follow the direction the learner reviews in, so the button matches the session it opens.
  const reviewDirections = directionsFor(resolveReviewDirection(undefined, jar.get(REVIEW_DIRECTION_COOKIE)?.value));
  const base = href("/vocabulary");
  const hrefWith = (current: Search, patch: Partial<Search>) => {
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries({ ...current, ...patch })) if (v) params.set(k, v);
    const qs = params.toString();
    return qs ? `${base}?${qs}` : base;
  };
  const search = await searchParams;
  const current: Search = {
    level: DIFFICULTIES.some((d) => d.slug === search.level) ? search.level : undefined,
    subject: SUBJECTS.some((s) => s.slug === search.subject) ? search.subject : undefined,
    q: normalizeQuery(search.q),
    mine: search.mine === "1" ? "1" : undefined,
  };

  const [{ words, total, page, pageCount }, vocabSummary] = await Promise.all([
    listWords(
      user.id,
      {
        level: DIFFICULTIES.find((d) => d.slug === current.level)?.value,
        subject: SUBJECTS.find((s) => s.slug === current.subject)?.value,
        q: current.q,
        mine: current.mine === "1",
      },
      parsePage(search.page),
    ),
    getVocabularySummary(user.id),
  ]);
  // Filter links start again from page 1; only the pager carries a page.
  const pageHref = (target: number) => hrefWith(current, { page: target > 1 ? String(target) : undefined });
  const [creditBefore, creditAfter] = t.vocabulary.credit.split("{licence}");

  const summary = { ...vocabSummary, due: reviewDirections.reduce((sum, d) => sum + vocabSummary.due[d], 0) };

  const pill = (active: boolean) =>
    cn(
      "shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
      active
        ? "border-strong bg-strong text-on-strong"
        : "border-line bg-surface text-muted hover:border-line-strong hover:text-ink",
    );

  return (
    <div>
      <header className="flex animate-rise flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow">
            {t.vocabulary.builder} · {alt.vocabulary.builder}
          </p>
          <h1 className="mt-2 font-display text-4xl font-medium tracking-tight sm:text-5xl">{t.vocabulary.title}</h1>
          <p className="mt-3 max-w-2xl text-muted">{t.vocabulary.intro}</p>
        </div>
      </header>

      {/* Review summary */}
      <section aria-label={t.vocabulary.summary} className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto]">
        <div className="card grid grid-cols-3 divide-x divide-line p-2">
          {[
            { value: summary.saved, label: t.vocabulary.saved },
            { value: summary.mastered, label: t.vocabulary.mastered },
            { value: summary.due, label: t.vocabulary.due },
          ].map((s) => (
            <div key={s.label} className="px-3 py-2 text-center sm:px-5">
              <p className="font-display text-3xl leading-none font-semibold">{s.value}</p>
              <p className="mt-1.5 text-xs text-muted">{s.label}</p>
            </div>
          ))}
        </div>
        {summary.due > 0 ? (
          <Link href={href("/vocabulary/review")} className="btn btn-accent h-full min-h-14 rounded-[var(--radius-card)] px-7 text-base">
            {p(t.vocabulary.reviewDue, summary.due)} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />
          </Link>
        ) : (
          <div className="flex items-center rounded-[var(--radius-card)] border border-dashed border-line px-6 py-4 text-sm text-muted">
            {summary.saved === 0 ? t.vocabulary.saveFirst : t.vocabulary.caughtUp}
          </div>
        )}
      </section>

      {/* Filters */}
      <div className="card mt-6 space-y-3 p-4 sm:p-5">
        <form action={base} className="relative">
          {current.level && <input type="hidden" name="level" value={current.level} />}
          {current.subject && <input type="hidden" name="subject" value={current.subject} />}
          {current.mine && <input type="hidden" name="mine" value="1" />}
          <Search className="pointer-events-none absolute start-4 top-1/2 size-4 -translate-y-1/2 text-subtle" aria-hidden />
          <label htmlFor="q" className="sr-only">
            {t.vocabulary.searchLabel}
          </label>
          <input
            id="q"
            name="q"
            type="search"
            defaultValue={current.q}
            placeholder={t.vocabulary.searchPlaceholder}
            className="input ps-11"
          />
        </form>
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
          <Link href={hrefWith(current, { mine: undefined })} scroll={false} className={pill(!current.mine)}>
            {t.vocabulary.allWords}
          </Link>
          <Link href={hrefWith(current, { mine: "1" })} scroll={false} className={pill(Boolean(current.mine))}>
            {t.vocabulary.myWords}
          </Link>
          <span className="mx-1 w-px shrink-0 bg-line" aria-hidden />
          {DIFFICULTIES.map((d) => (
            <Link
              key={d.slug}
              href={hrefWith(current, { level: current.level === d.slug ? undefined : d.slug })}
              scroll={false}
              aria-current={current.level === d.slug ? "true" : undefined}
              className={pill(current.level === d.slug)}
            >
              {t.labels.difficulties[d.value]}
            </Link>
          ))}
        </div>
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
          {SUBJECTS.map((s) => (
            <Link
              key={s.slug}
              href={hrefWith(current, { subject: current.subject === s.slug ? undefined : s.slug })}
              scroll={false}
              aria-current={current.subject === s.slug ? "true" : undefined}
              className={pill(current.subject === s.slug)}
            >
              {t.labels.subjects[s.value]}
            </Link>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {p(t.vocabulary.count, total)}
        {current.q && (
          <>
            {" "}
            {f(t.vocabulary.forQuery, { q: current.q })} ·{" "}
            <Link href={hrefWith(current, { q: undefined })} className="font-medium text-accent underline">
              {t.vocabulary.clearSearch}
            </Link>
          </>
        )}
      </p>

      {words.length > 0 ? (
        <div className="mt-3 grid items-start gap-3 lg:grid-cols-2">
          {words.map((w) => (
            <WordCard key={w.id} word={toWordView(w, t.labels.subjects)} />
          ))}
        </div>
      ) : (
        <div className="card mt-3 p-8 text-center">
          <p className="font-medium">{current.mine ? t.vocabulary.emptyMine : t.vocabulary.empty}</p>
          <Link href={base} className="btn btn-secondary mt-4">
            {t.vocabulary.showAll}
          </Link>
        </div>
      )}

      {pageCount > 1 && (
        <nav aria-label={t.vocabulary.pages} className="mt-6 flex items-center justify-between gap-3">
          {page > 1 ? (
            <Link href={pageHref(page - 1)} rel="prev" className="btn btn-secondary">
              <ChevronLeft className="size-4 rtl:rotate-180" aria-hidden /> {t.vocabulary.previous}
            </Link>
          ) : (
            <span className="btn btn-secondary pointer-events-none opacity-40" aria-hidden>
              <ChevronLeft className="size-4 rtl:rotate-180" /> {t.vocabulary.previous}
            </span>
          )}
          <p className="text-sm text-muted">
            {f(t.vocabulary.pageOf, { page: n(page), pages: n(pageCount) })}
          </p>
          {page < pageCount ? (
            <Link href={pageHref(page + 1)} rel="next" className="btn btn-secondary">
              {t.vocabulary.next} <ChevronRight className="size-4 rtl:rotate-180" aria-hidden />
            </Link>
          ) : (
            <span className="btn btn-secondary pointer-events-none opacity-40" aria-hidden>
              {t.vocabulary.next} <ChevronRight className="size-4 rtl:rotate-180" />
            </span>
          )}
        </nav>
      )}

      <p className="mt-10 max-w-3xl text-xs leading-relaxed text-muted">
        {creditBefore}
        <a href={LICENCE_URL} target="_blank" rel="license noopener noreferrer" className="underline hover:text-ink">
          {t.vocabulary.licence}
        </a>
        {creditAfter}
      </p>
    </div>
  );
}
