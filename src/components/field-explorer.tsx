"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Shuffle } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { SUBJECTS } from "@/lib/labels";
import { PHRASE_KINDS, phrasebank, type Phrase, type PhraseKind } from "@/content/phrasebank";
import type { Subject } from "@/generated/prisma/enums";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cn } from "@/lib/cn";
import { NoteText } from "@/components/bidi-text";

const PER_KIND = 3;

type Picks = Record<PhraseKind, number[]>;
type Bank = Record<Subject, Record<PhraseKind, Phrase[]>>;

/** The first items of each kind: what the server renders, so hydration matches. */
const firstPicks = (): Picks =>
  Object.fromEntries(PHRASE_KINDS.map((k) => [k, Array.from({ length: PER_KIND }, (_, i) => i)])) as Picks;

/** n distinct random indices below `size`, in random order. */
function sample(size: number, n: number): number[] {
  const pool = Array.from({ length: size }, (_, i) => i);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(n, size));
}

const sameSet = (a: number[], b: number[]) => a.length === b.length && a.every((x) => b.includes(x));

/** A fresh random set for each kind, different from the current one where the bank allows. */
function randomPicks(bank: Bank, subject: Subject, current?: Picks): Picks {
  return Object.fromEntries(
    PHRASE_KINDS.map((kind) => {
      const size = bank[subject][kind].length;
      let pick = sample(size, PER_KIND);
      for (let tries = 0; current && size > PER_KIND && sameSet(pick, current[kind]) && tries < 5; tries++) {
        pick = sample(size, PER_KIND);
      }
      return [kind, pick];
    }),
  ) as Picks;
}

/**
 * The seven fields as tabs. Choosing one shows random words, clauses, idioms and
 * collocations from that field, in English and Arabic. Words come from the Vocabulary
 * Builder’s bank when the page has a sample of it, otherwise from the built-in phrasebank.
 */
export function FieldExplorer({
  accents,
  words,
}: {
  accents: Dictionary["labels"]["subjects"];
  words?: Record<Subject, Phrase[]> | null;
}) {
  const { locale, dir, t, f, href, alignStart } = useI18n();
  const [active, setActive] = useState(0);
  const [picks, setPicks] = useState<Picks>(firstPicks);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const altLocale = locale === "ar" ? "en" : "ar";
  const subject = SUBJECTS[active];
  const bank = useMemo<Bank>(
    () =>
      words
        ? (Object.fromEntries(
            SUBJECTS.map(({ value }) => [value, { ...phrasebank[value], words: words[value] }]),
          ) as Bank)
        : phrasebank,
    [words],
  );

  function select(index: number, focus = false) {
    setActive(index);
    setPicks(randomPicks(bank, SUBJECTS[index].value));
    if (focus) tabs.current[index]?.focus();
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const last = SUBJECTS.length - 1;
    // Arrow keys follow the reading direction.
    const forward = dir === "rtl" ? "ArrowLeft" : "ArrowRight";
    const back = dir === "rtl" ? "ArrowRight" : "ArrowLeft";
    let next: number | null = null;
    if (e.key === forward) next = active === last ? 0 : active + 1;
    else if (e.key === back) next = active === 0 ? last : active - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    select(next, true);
  }

  return (
    <div className="mt-10">
      <div
        role="tablist"
        aria-label={t.landing.explorer.label}
        onKeyDown={onKeyDown}
        className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-4 lg:grid-cols-7"
      >
        {SUBJECTS.map((s, i) => {
          const selected = i === active;
          return (
            <button
              key={s.value}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`field-tab-${s.slug}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="field-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              className={cn(
                "px-4 py-6 text-start transition-colors last:col-span-2 lg:last:col-span-1 focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent",
                selected ? "bg-strong text-on-strong" : "bg-surface-2 hover:bg-surface",
              )}
            >
              <span className="block font-medium">{t.labels.subjects[s.value]}</span>
              <span
                lang={altLocale}
                dir={altLocale === "ar" ? "rtl" : "ltr"}
                className={cn("block", alignStart, selected ? "text-on-strong-accent" : "text-accent")}
              >
                {accents[s.value]}
              </span>
            </button>
          );
        })}
      </div>

      <div id="field-panel" role="tabpanel" aria-labelledby={`field-tab-${subject.slug}`} className="mt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="max-w-2xl text-muted">{t.landing.explorer.hint}</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-secondary" onClick={() => setPicks((p) => randomPicks(bank, subject.value, p))}>
              <Shuffle className="size-4" aria-hidden /> {t.landing.explorer.shuffle}
            </button>
            <Link href={href(`/lab?subject=${subject.slug}`)} className="btn btn-ghost">
              {f(t.landing.explorer.practise, { field: t.labels.subjects[subject.value] })}
              <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />
            </Link>
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {PHRASE_KINDS.map((kind) => (
            <section key={kind} aria-labelledby={`kind-${kind}`} className="card p-5" data-kind={kind}>
              <h3 id={`kind-${kind}`} className="eyebrow">
                {t.landing.explorer.kinds[kind]}
              </h3>
              <p className="mt-1 text-xs text-muted">{t.landing.explorer.kindHints[kind]}</p>
              <ul className="mt-4 divide-y divide-line">
                {picks[kind].map((index) => {
                  const item = bank[subject.value][kind][index];
                  return (
                    <li key={`${subject.value}-${index}`} className="animate-fade py-3 first:pt-0 last:pb-0">
                      <p lang="en" dir="ltr" className={cn("font-display text-lg leading-snug text-ink", alignStart)}>
                        {item.en}
                      </p>
                      <p lang="ar" dir="rtl" className={cn("mt-0.5 text-lg text-accent-strong", alignStart)}>
                        {item.ar}
                      </p>
                      {item.note && (
                        <p className="mt-1 text-xs text-muted">
                          {locale === "en" ? <NoteText text={item.note.en} /> : item.note.ar}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
