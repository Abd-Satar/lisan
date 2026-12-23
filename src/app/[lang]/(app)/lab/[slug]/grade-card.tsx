"use client";

import { Fragment } from "react";
import { ArrowUpRight, Check, Gauge, Info, LoaderCircle, Sparkles } from "lucide-react";
import { BidiText } from "@/components/bidi-text";
import { useI18n } from "@/i18n/client";
import { CRITERIA, LEVELS, type AutoNote, type Grade } from "@/lib/grade";
import { cn } from "@/lib/cn";

export type GradeStatus = "pending" | "done" | "unavailable" | "limit";

type Props = {
  grade: Grade;
  status: GradeStatus;
  source: "ar" | "en";
  target: "ar" | "en";
};

/** Five short bars, filled up to the value: the same shape for the level and for each criterion. */
function Steps({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn("flex gap-1", className)} aria-hidden>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={cn("h-2 flex-1 rounded-full", n <= value ? "bg-accent" : "bg-faint")} />
      ))}
    </span>
  );
}

/** Fills {items} in a template with each item marked up in its own language. */
function WithItems({ template, items, lang }: { template: string; items: string[]; lang: "ar" | "en" }) {
  // The separator belongs to the sentence around the items, so it follows the interface language.
  const { locale } = useI18n();
  const [before, after = ""] = template.split("{items}");
  return (
    <>
      {before}
      {items.map((item, i) => (
        <Fragment key={i}>
          {i > 0 && (locale === "ar" ? "، " : ", ")}
          <bdi lang={lang} className="font-medium text-ink">
            {item}
          </bdi>
        </Fragment>
      ))}
      {after}
    </>
  );
}

export function GradeCard({ grade, status, source, target }: Props) {
  const { t, f } = useI18n();

  if (status === "pending") {
    return (
      <section aria-live="polite" aria-busy className="card flex items-center gap-3 p-5 sm:p-7">
        <LoaderCircle className="size-5 shrink-0 animate-spin text-accent" aria-hidden />
        <p className="text-sm text-muted">{t.grade.grading}</p>
      </section>
    );
  }

  const stepIndex = LEVELS.indexOf(grade.level) + 1;
  const { feedback, notes, criteria } = grade.detail;
  const isAi = grade.source === "ai";
  const feedbackLang = feedback?.locale ?? "en";

  function noteText(note: AutoNote) {
    switch (note.code) {
      case "wrongScript":
        return f(t.grade.notes.wrongScript, { language: t.labels.languages[target] });
      case "literal":
        return <WithItems template={t.grade.notes.literal} items={note.items ?? []} lang={target} />;
      case "missingTerms":
        return <WithItems template={t.grade.notes.missingTerms} items={note.items ?? []} lang={source} />;
      default:
        return t.grade.notes[note.code];
    }
  }

  return (
    <section aria-labelledby="grade-title" aria-live="polite" className="card animate-fade p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="grade-title" className="eyebrow">
          {t.grade.title}
        </h2>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
            isAi ? "bg-accent-soft text-accent-strong" : "bg-sunken text-muted",
          )}
        >
          {isAi ? <Sparkles className="size-3.5" aria-hidden /> : <Gauge className="size-3.5" aria-hidden />}
          {isAi ? t.grade.sourceAi : t.grade.sourceAuto}
        </span>
      </div>

      <div className="mt-5 grid gap-6 sm:grid-cols-[minmax(0,14rem)_1fr] sm:gap-10">
        {/* Overall */}
        <div>
          <p className="flex items-baseline gap-2">
            <span className="font-display text-6xl leading-none font-medium text-ink tabular-nums" data-testid="grade-score">
              {grade.score}
            </span>
            <span className="text-sm text-muted">{t.grade.outOf}</span>
          </p>
          <p className="mt-3 font-display text-2xl font-medium text-accent-strong" data-testid="grade-level">
            {t.grade.levels[grade.level]}
          </p>
          <Steps value={stepIndex} className="mt-2 max-w-40" />
          <p className="sr-only">{f(t.grade.levelStep, { n: stepIndex })}</p>
          <p className="mt-2 text-sm text-muted">{t.grade.levelHints[grade.level]}</p>
        </div>

        {/* Criteria */}
        <dl className="space-y-4 self-center">
          {CRITERIA.map((c) => (
            <div key={c}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <dt className="font-medium text-ink">{t.grade.criteria[c]}</dt>
                <dd className="text-muted tabular-nums">{f(t.grade.criterionValue, { value: criteria[c] })}</dd>
              </div>
              <Steps value={criteria[c]} className="mt-1.5" />
            </div>
          ))}
        </dl>
      </div>

      {/* AI feedback */}
      {feedback && (
        <div lang={feedbackLang} dir={feedbackLang === "ar" ? "rtl" : "ltr"} className="mt-6 space-y-5 border-t border-line pt-5">
          {feedback.summary && <p className="text-[0.95rem] leading-relaxed text-ink">{feedback.summary}</p>}
          {(feedback.strengths.length > 0 || feedback.improvements.length > 0) && (
            <div className="grid gap-5 sm:grid-cols-2">
              {feedback.strengths.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold">{t.grade.strengths}</h3>
                  <ul className="mt-2 space-y-2">
                    {feedback.strengths.map((s, i) => (
                      <li key={i} className="flex gap-2 text-sm">
                        <Check className="mt-0.5 size-4 shrink-0 text-accent" strokeWidth={2.5} aria-hidden />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {feedback.improvements.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold">{t.grade.improvements}</h3>
                  <ul className="mt-2 space-y-2">
                    {feedback.improvements.map((s, i) => (
                      <li key={i} className="flex gap-2 text-sm">
                        <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-warn rtl:-scale-x-100" strokeWidth={2.5} aria-hidden />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
          {feedback.revision && (
            <div className="rounded-2xl bg-canvas p-4 sm:p-5">
              <h3 className="text-sm font-semibold">{t.grade.revision}</h3>
              <p className="text-xs text-muted">{t.grade.revisionHint}</p>
              <BidiText lang={target} className={cn("mt-2", target === "ar" ? "text-xl leading-[1.9]" : "text-lg leading-relaxed")}>
                {feedback.revision}
              </BidiText>
            </div>
          )}
        </div>
      )}

      {/* Automatic notes */}
      {!feedback && notes.length > 0 && (
        <ul className="mt-6 space-y-2 border-t border-line pt-5">
          {notes.map((note, i) => (
            <li key={i} className="flex gap-2 text-sm text-muted">
              <Info className="mt-0.5 size-4 shrink-0 text-subtle" aria-hidden />
              <span>{noteText(note)}</span>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-5 text-xs text-muted">
        {status === "limit" ? t.grade.aiLimit : status === "unavailable" ? t.grade.aiUnavailable : null}
        {status !== "done" && " "}
        {isAi ? t.grade.aiHint : t.grade.autoHint}
      </p>
    </section>
  );
}
