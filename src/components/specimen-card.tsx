"use client";

import { useRef, useState } from "react";
import { Check, Shuffle, X } from "lucide-react";
import { specimens } from "@/content/specimens";
import { useI18n } from "@/i18n/client";
import { shuffle } from "@/lib/shuffle";
import { cn } from "@/lib/cn";
import { NoteText } from "@/components/bidi-text";

const dirOf = (lang: "en" | "ar") => (lang === "ar" ? "rtl" : "ltr");

/**
 * The landing page's worked example: an idiom and three renderings, one to avoid and two that
 * work. It opens on the first example (so the server and the browser agree), then "Another
 * example" goes through the rest in a random order, each once before any repeats.
 */
export function SpecimenCard() {
  const { t, f, locale, alignStart } = useI18n();
  const [index, setIndex] = useState(0);
  const queue = useRef<number[]>([]);
  const specimen = specimens[index];
  const target = specimen.lang === "en" ? "ar" : "en";

  function next() {
    if (queue.current.length === 0) {
      queue.current = shuffle(specimens.map((_, i) => i).filter((i) => i !== index));
    }
    setIndex(queue.current.shift()!);
  }

  return (
    <div className="card overflow-hidden shadow-[0_30px_60px_-35px_rgba(20,36,58,0.45)]">
      <div className="border-b border-line bg-surface-2 px-6 py-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
            {f(t.landing.specimenSource, { lang: t.labels.languages[specimen.lang] })}
          </p>
          <button
            type="button"
            onClick={next}
            className="-me-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:bg-sunken hover:text-ink"
          >
            <Shuffle className="size-3.5" aria-hidden /> {t.landing.specimenShuffle}
          </button>
        </div>
        <p
          key={`source-${index}`}
          lang={specimen.lang}
          dir={dirOf(specimen.lang)}
          data-testid="specimen-source"
          className={cn(
            "mt-2 animate-fade text-2xl leading-snug",
            specimen.lang === "en" && "font-display",
            alignStart,
          )}
        >
          {specimen.before}
          <mark className="rounded bg-accent-muted px-1 text-ink">{specimen.mark}</mark>
          {specimen.after}
        </p>
      </div>
      <ul key={`options-${index}`} className="animate-fade divide-y divide-line px-6" aria-live="polite">
        {specimen.options.map((o) => (
          <li key={o.text} className="flex gap-3 py-4">
            <span
              className={cn(
                "mt-1.5 flex size-5 shrink-0 items-center justify-center rounded-full",
                o.ok ? "bg-accent-soft text-accent" : "bg-danger-soft text-danger",
              )}
              role="img"
              aria-label={o.ok ? t.common.works : t.common.avoid}
            >
              {o.ok ? <Check className="size-3" strokeWidth={3} /> : <X className="size-3" strokeWidth={3} />}
            </span>
            <div className="min-w-0 flex-1">
              <p
                lang={target}
                dir={dirOf(target)}
                className={cn(
                  "text-xl",
                  target === "en" && "font-display",
                  alignStart,
                  !o.ok && "text-muted line-through decoration-danger/50",
                )}
              >
                {o.text}
              </p>
              <p className="text-sm text-muted">{locale === "en" ? <NoteText text={o.note.en} /> : o.note.ar}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
