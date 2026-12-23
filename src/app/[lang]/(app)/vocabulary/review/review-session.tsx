"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Eye, PartyPopper, RotateCcw } from "lucide-react";
import { reviewWord } from "@/app/actions/vocabulary";
import { SpeakButton } from "@/components/speak-button";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";
import { MASTERED_BOX } from "@/lib/leitner";

type Card = {
  id: string;
  /** EN_AR shows the English word first; AR_EN the Arabic. */
  direction: "EN_AR" | "AR_EN";
  english: string;
  arabic: string;
  arabicAlt: string[];
  partOfSpeech: string;
  ipa: string | null;
  pronunciation: string | null;
  definition: string;
  definitionAr: string | null;
  exampleEn: string | null;
  exampleAr: string | null;
  box: number;
};

export function ReviewSession({ cards }: { cards: Card[] }) {
  const { locale, t, f, href } = useI18n();
  const [queue, setQueue] = useState(cards);
  const [revealed, setRevealed] = useState(false);
  const [stats, setStats] = useState({ knew: 0, again: 0, mastered: 0 });
  const [error, setError] = useState(false);
  const total = cards.length;

  if (total === 0) {
    return (
      <div className="card mt-6 p-8 text-center">
        <p className="font-display text-2xl">{t.review.emptyTitle}</p>
        <p className="mt-2 text-muted">{t.review.emptyBody}</p>
        <Link href={href("/vocabulary")} className="btn btn-primary mt-6">
          {t.review.browse}
        </Link>
      </div>
    );
  }

  const card = queue[0];
  if (!card) {
    return (
      <div className="card mt-6 animate-rise p-8 text-center">
        <PartyPopper className="mx-auto size-8 text-amber-600" aria-hidden />
        <p className="mt-4 font-display text-3xl">{t.review.complete}</p>
        <p className="mt-2 text-muted">
          {f(t.review.stats, { knew: stats.knew, again: stats.again })}
          {stats.mastered > 0 && ` · ${f(t.review.newlyMastered, { count: stats.mastered })}`}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href={href("/dashboard")} className="btn btn-primary">
            {t.review.toDashboard}
          </Link>
          <Link href={href("/lab")} className="btn btn-secondary">
            {t.review.practise}
          </Link>
        </div>
      </div>
    );
  }

  const done = total - queue.length;
  const side = card.direction === "EN_AR" ? "en-ar" : "ar-en";

  function answer(knew: boolean) {
    const current = queue[0];
    setRevealed(false);
    setError(false);
    // Missed cards go to the back of this session's queue so the learner sees them again.
    setQueue((q) => (knew ? q.slice(1) : [...q.slice(1), current]));
    setStats((s) => ({ ...s, knew: s.knew + (knew ? 1 : 0), again: s.again + (knew ? 0 : 1) }));
    reviewWord({ wordId: current.id, direction: current.direction, knew })
      .then((res) => {
        if (res.ok && res.mastered && current.box < MASTERED_BOX) setStats((s) => ({ ...s, mastered: s.mastered + 1 }));
        if (!res.ok) setError(true);
      })
      .catch(() => setError(true));
  }

  return (
    <div className="mt-6">
      <div className="flex items-center gap-3 text-sm text-muted">
        <div
          className="h-1.5 flex-1 overflow-hidden rounded-full bg-sunken"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={done}
          aria-label={t.review.progress}
        >
          <div className="h-full rounded-full bg-teal-600 transition-[width] duration-500" style={{ width: `${(done / total) * 100}%` }} />
        </div>
        <span>
          {done} / {total}
        </span>
      </div>

      <article key={card.id + card.direction + queue.length} className="card mt-5 animate-rise overflow-hidden" data-side={side}>
        {side === "en-ar" ? (
          <div className="flex flex-col items-center px-6 pt-10 pb-8 text-center">
            <span lang="en" className="text-xs text-muted italic">
              {card.partOfSpeech}
            </span>
            <h2 lang="en" className="mt-2 font-display text-5xl font-semibold tracking-tight">
              {card.english}
            </h2>
            <Pronunciation card={card} />
          </div>
        ) : (
          <div className="flex flex-col items-center px-6 pt-10 pb-8 text-center">
            <span lang="en" className="text-xs text-muted italic">
              {card.partOfSpeech}
            </span>
            <h2 lang="ar" dir="rtl" className="mt-2 text-5xl leading-[1.5] font-semibold">
              {card.arabic}
            </h2>
            {card.arabicAlt.length > 0 && (
              <p lang="ar" dir="rtl" className="mt-1 text-lg text-muted">
                {card.arabicAlt.join("، ")}
              </p>
            )}
          </div>
        )}

        {revealed ? (
          <div className="animate-fade border-t border-line bg-surface-2 px-6 py-7 text-center">
            {side === "en-ar" ? (
              <>
                <p lang="ar" dir="rtl" className="text-4xl font-semibold text-accent-strong">
                  {card.arabic}
                </p>
                {card.arabicAlt.length > 0 && (
                  <p lang="ar" dir="rtl" className="mt-1 text-lg text-muted">
                    {card.arabicAlt.join("، ")}
                  </p>
                )}
              </>
            ) : (
              <>
                <p lang="en" className="font-display text-4xl font-semibold tracking-tight text-accent-strong">
                  {card.english}
                </p>
                <Pronunciation card={card} />
              </>
            )}
            {locale === "ar" && card.definitionAr ? (
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed" data-testid="card-definition">
                {card.definitionAr}
              </p>
            ) : (
              <p lang="en" dir="ltr" className="mx-auto mt-4 max-w-md text-sm" data-testid="card-definition">
                {card.definition}
              </p>
            )}
            {(card.exampleEn || card.exampleAr) && (
              <div className="mx-auto mt-4 max-w-md space-y-1 rounded-xl bg-surface p-4">
                {card.exampleEn && (
                  <p lang="en" className="font-display italic">
                    “{card.exampleEn}”
                  </p>
                )}
                {card.exampleAr && (
                  <p lang="ar" dir="rtl" className="text-muted">
                    {card.exampleAr}
                  </p>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="border-t border-line bg-surface-2 px-6 py-7 text-center text-sm text-muted">
            {side === "en-ar" ? t.review.prompt : t.review.promptArEn}
          </div>
        )}
      </article>

      <div className="pb-safe sticky bottom-20 mt-5 lg:bottom-6">
        {revealed ? (
          <div className="grid grid-cols-2 gap-3">
            <button type="button" className="btn btn-secondary min-h-13 text-base" onClick={() => answer(false)}>
              <RotateCcw className="size-4" aria-hidden /> {t.review.stillLearning}
            </button>
            <button type="button" className="btn btn-accent min-h-13 text-base" onClick={() => answer(true)}>
              <Check className="size-4" aria-hidden /> {t.review.knewIt}
            </button>
          </div>
        ) : (
          <button type="button" className={cn("btn btn-primary min-h-13 w-full text-base")} onClick={() => setRevealed(true)}>
            <Eye className="size-4" aria-hidden /> {side === "en-ar" ? t.review.show : t.review.showEnglish}
          </button>
        )}
        {error && (
          <p role="alert" className="mt-2 text-center text-sm text-danger">
            {t.review.notSaved}
          </p>
        )}
      </div>
    </div>
  );
}

/** IPA, a syllable guide (when the word has them) and a Listen button for the English word. */
function Pronunciation({ card }: { card: Card }) {
  return (
    <div className="mt-3 flex items-center justify-center gap-3 text-sm text-muted" dir="ltr">
      {card.ipa && <span className="font-mono">{card.ipa}</span>}
      {card.pronunciation && <span>{card.pronunciation}</span>}
      <SpeakButton text={card.english} />
    </div>
  );
}
