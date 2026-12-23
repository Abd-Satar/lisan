"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { BookmarkCheck, BookmarkPlus, ChevronDown, ExternalLink, Info } from "lucide-react";
import { removeWord, saveWord } from "@/app/actions/vocabulary";
import { SpeakButton } from "@/components/speak-button";
import { DifficultyMeter } from "@/components/difficulty-meter";
import type { WordView } from "@/lib/word-view";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";

export type { WordView };

const MASTERY_STEPS = 4;

const wiktionaryUrl = (word: string) => `https://en.wiktionary.org/wiki/${encodeURIComponent(word.replace(/ /g, "_"))}#English`;

export function WordCard({ word }: { word: WordView }) {
  const { locale, t, f, alignStart } = useI18n();
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(word.status !== null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const panelId = `word-${word.id}`;

  function toggleSaved() {
    const nextSaved = !saved;
    setSaved(nextSaved);
    startTransition(async () => {
      const res = nextSaved ? await saveWord(word.id) : await removeWord(word.id);
      if (!res.ok) setSaved(!nextSaved);
      // Refresh the server-rendered counts; client state such as open cards is kept.
      else router.refresh();
    });
  }

  return (
    <article className={cn("card overflow-hidden transition-colors", open && "border-line-strong")}>
      <div className="flex items-start gap-3 p-4 sm:p-5">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex min-w-0 flex-1 items-start justify-between gap-4 text-start"
        >
          {/* The English headword block keeps its own direction, aligned to the page's start edge. */}
          <span lang="en" dir="ltr" className={cn("min-w-0", alignStart)}>
            <span className="flex flex-wrap items-baseline gap-x-2 rtl:justify-end">
              <span className="font-display text-xl font-semibold">{word.english}</span>
              <span className="text-xs text-muted italic">{word.partOfSpeech}</span>
            </span>
            {(word.ipa || word.pronunciation) && (
              <span className="mt-0.5 block text-sm text-muted">
                {word.ipa && <span className="font-mono text-[0.8rem]">{word.ipa}</span>}
                {word.ipa && word.pronunciation && <span className="mx-1.5 text-faint">·</span>}
                {word.pronunciation}
              </span>
            )}
          </span>
          <span lang="ar" dir="rtl" className="shrink-0 text-xl font-semibold text-accent-strong">
            {word.arabic}
          </span>
        </button>
        <div className="flex shrink-0 items-center gap-1.5">
          <SpeakButton text={word.english} />
          <button
            type="button"
            onClick={toggleSaved}
            disabled={pending}
            aria-pressed={saved}
            aria-label={f(saved ? t.vocabulary.remove : t.vocabulary.save, { word: word.english })}
            className={cn(
              "inline-flex size-9 items-center justify-center rounded-full border transition-colors",
              saved
                ? "border-teal-700 bg-teal-700 text-white"
                : "border-line bg-surface text-muted hover:border-line-strong hover:text-ink",
            )}
          >
            {saved ? <BookmarkCheck className="size-4" aria-hidden /> : <BookmarkPlus className="size-4" aria-hidden />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? t.vocabulary.hideDetails : t.vocabulary.showDetails}
            className="inline-flex size-9 items-center justify-center rounded-full text-muted hover:bg-canvas"
          >
            <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} aria-hidden />
          </button>
        </div>
      </div>

      {open && (
        <div id={panelId} className="animate-fade border-t border-line bg-surface-2 px-4 py-5 sm:px-5">
          {/* The Arabic interface shows the Arabic definition where there is one, else the English. */}
          {locale === "ar" && word.definitionAr ? (
            <p className={cn("text-[0.95rem] leading-relaxed", alignStart)} data-testid="word-definition">
              {word.definitionAr}
            </p>
          ) : (
            <p lang="en" dir="ltr" className={cn("text-[0.95rem]", alignStart)} data-testid="word-definition">
              {word.definition}
            </p>
          )}

          {word.arabicAlt.length > 0 && (
            <p className="mt-3 text-sm text-muted">
              {t.vocabulary.also}{" "}
              <span lang="ar" dir="rtl" className="text-base text-ink">
                {word.arabicAlt.join("، ")}
              </span>
            </p>
          )}

          {(word.exampleEn || word.exampleAr) && (
            <div className={cn("mt-4 grid gap-3 rounded-xl bg-surface p-4", word.exampleEn && word.exampleAr && "sm:grid-cols-2")}>
              {word.exampleEn && (
                <p lang="en" dir="ltr" className={cn("font-display text-[1.05rem] italic", alignStart)}>
                  “{word.exampleEn}”
                </p>
              )}
              {word.exampleAr && (
                <p
                  lang="ar"
                  dir="rtl"
                  className={cn("text-[1.05rem] text-accent-strong", word.exampleEn && "sm:border-s sm:border-line sm:ps-4")}
                >
                  {word.exampleAr}
                </p>
              )}
            </div>
          )}

          <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            {word.synonyms.length > 0 && (
              <div>
                <dt className="text-xs font-semibold tracking-wider text-subtle uppercase">{t.vocabulary.synonyms}</dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {word.synonyms.map((s) => (
                    <span key={s} lang="en" className="chip">
                      {s}
                    </span>
                  ))}
                </dd>
              </div>
            )}
            {word.antonyms.length > 0 && (
              <div>
                <dt className="text-xs font-semibold tracking-wider text-subtle uppercase">{t.vocabulary.antonyms}</dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {word.antonyms.map((s) => (
                    <span key={s} lang="en" className="chip border-dashed">
                      {s}
                    </span>
                  ))}
                </dd>
              </div>
            )}
          </dl>

          {word.usageNote && (
            <p className="mt-4 flex gap-2.5 rounded-xl border border-amber-600/25 bg-warn-soft p-3.5 text-sm">
              <Info className="mt-0.5 size-4 shrink-0 text-warn" aria-hidden />
              <span>
                <span className="font-semibold">{t.vocabulary.note} </span>
                <span lang="en">{word.usageNote}</span>
              </span>
            </p>
          )}

          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted">
            <DifficultyMeter difficulty={word.level} label={t.labels.difficulties[word.level]} />
            <span className="text-faint">•</span>
            {word.subjectLabel}
            {word.status === "MASTERED" && (
              <>
                <span className="text-faint">•</span>
                <span className="font-semibold text-accent">{t.vocabulary.mastered}</span>
              </>
            )}
            {word.source === "WIKTIONARY" && (
              <>
                <span className="text-faint">•</span>
                <a
                  href={wiktionaryUrl(word.english)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={f(t.vocabulary.wiktionaryEntry, { word: word.english })}
                  className="inline-flex items-center gap-1 underline decoration-line-strong underline-offset-2 hover:text-ink"
                >
                  {t.vocabulary.fromWiktionary}
                  <ExternalLink className="size-3 rtl:-scale-x-100" aria-hidden />
                </a>
              </>
            )}
          </p>

          {saved && word.progress && (
            <dl className="mt-4 grid gap-2 rounded-xl bg-surface-2 p-3.5 text-xs sm:grid-cols-2 sm:gap-6">
              {(["EN_AR", "AR_EN"] as const).map((d) => {
                const box = word.progress![d];
                return (
                  <div key={d}>
                    <div className="flex items-baseline justify-between gap-2">
                      <dt className="font-medium text-ink">{t.labels.directions[d]}</dt>
                      <dd className={box >= MASTERY_STEPS ? "font-semibold text-accent" : "text-muted"}>
                        {box >= MASTERY_STEPS ? t.vocabulary.mastered : f(t.vocabulary.progressStep, { n: box })}
                      </dd>
                    </div>
                    <span className="mt-1.5 flex gap-1" aria-hidden>
                      {Array.from({ length: MASTERY_STEPS }, (_, i) => (
                        <span key={i} className={cn("h-1.5 flex-1 rounded-full", i < box ? "bg-accent" : "bg-faint")} />
                      ))}
                    </span>
                  </div>
                );
              })}
            </dl>
          )}
        </div>
      )}
    </article>
  );
}
