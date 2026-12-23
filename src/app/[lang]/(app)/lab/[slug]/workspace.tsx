"use client";

import { useEffect, useRef, useState, useSyncExternalStore, useTransition } from "react";
import Link from "next/link";
import { ArrowRight, Check, CircleDashed, Lightbulb, RotateCcw, Send, X } from "lucide-react";
import type { Direction } from "@/generated/prisma/enums";
import type { TranslationChoice } from "@/lib/content-types";
import { gradeAttemptWithAI, rateAttempt, submitTranslation, type SubmitResult } from "@/app/actions/lab";
import type { Grade } from "@/lib/grade";
import { GradeCard, type GradeStatus } from "./grade-card";
import { ArabicNoteText, BidiText, NoteText } from "@/components/bidi-text";
import { useI18n } from "@/i18n/client";
import { languages } from "@/lib/labels";
import { wordCount } from "@/lib/evaluate";
import { cn } from "@/lib/cn";

type Props = {
  exercise: {
    id: string;
    slug: string;
    direction: Direction;
    brief: string;
    technique: string;
    sourceText: string;
    suggestions: string[];
    choices: TranslationChoice[];
  };
  next: { slug: string; title: string } | null;
  /** "Review" in the other language, for the bilingual divider. */
  reviewAccent: string;
};

const subscribeNothing = () => () => {};

export function ExerciseWorkspace({ exercise, next, reviewAccent }: Props) {
  const { locale, t, f, p, href, alignStart } = useI18n();
  const RATINGS = t.workspace.ratings.map((r, i) => ({ ...r, value: i + 1 }));
  const { source, target } = languages(exercise.direction);
  const draftKey = `lisan:draft:${exercise.slug}`;
  // Restore an unsent draft, so switching apps on a phone doesn't lose work.
  // The saved draft shows until the learner edits; the server renders an empty box.
  const savedDraft = useSyncExternalStore(
    subscribeNothing,
    () => window.localStorage.getItem(draftKey) ?? "",
    () => "",
  );
  const [edited, setEdited] = useState<string | null>(null);
  const text = edited ?? savedDraft;
  const setText = setEdited;
  const [result, setResult] = useState<Extract<SubmitResult, { ok: true }> | null>(null);
  const [error, setError] = useState<keyof typeof t.workspace.errors | null>(null);
  const [rating, setRating] = useState<number | null>(null);
  const [grade, setGrade] = useState<Grade | null>(null);
  const [gradeStatus, setGradeStatus] = useState<GradeStatus>("done");
  // The attempt the review shows; an AI grade that arrives after "Revise" is dropped.
  const currentAttempt = useRef<string | null>(null);
  const [pending, startTransition] = useTransition();
  const reviewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (result) return;
    const id = window.setTimeout(() => {
      if (text) window.localStorage.setItem(draftKey, text);
      else window.localStorage.removeItem(draftKey);
    }, 400);
    return () => window.clearTimeout(id);
  }, [text, draftKey, result]);

  function submit() {
    setError(null);
    startTransition(async () => {
      const res = await submitTranslation({ exerciseId: exercise.id, translation: text });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      window.localStorage.removeItem(draftKey);
      currentAttempt.current = res.attemptId;
      setResult(res);
      setGrade(res.grade);
      setGradeStatus(res.aiGrading ? "pending" : "done");
      setRating(null);
      if (res.aiGrading) void requestAiGrade(res.attemptId);
      requestAnimationFrame(() => reviewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    });
  }

  async function requestAiGrade(attemptId: string) {
    let status: GradeStatus = "unavailable";
    let aiGrade: Grade | null = null;
    try {
      const res = await gradeAttemptWithAI({ attemptId, locale });
      if (res.ok) {
        aiGrade = res.grade;
        status = "done";
      } else if (res.reason === "limit") {
        status = "limit";
      }
    } catch {
      // Network or server error: keep the automatic grade.
    }
    if (currentAttempt.current !== attemptId) return;
    if (aiGrade) setGrade(aiGrade);
    setGradeStatus(status);
  }

  function rate(value: number) {
    if (!result) return;
    setRating(value);
    void rateAttempt({ attemptId: result.attemptId, rating: value });
  }

  const sourceClass = source === "ar" ? "text-[1.6rem] leading-[2] sm:text-[1.75rem]" : "text-[1.45rem] leading-snug sm:text-[1.6rem]";
  const targetClass = target === "ar" ? "text-xl leading-[1.9]" : "font-display text-xl leading-relaxed";

  return (
    <div className="mt-6 space-y-6">
      {/* Brief */}
      <div className="flex gap-3 rounded-2xl border border-accent-muted bg-accent-soft p-4 text-sm">
        <Lightbulb className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
        <p>
          <span className="font-semibold">{t.workspace.brief}</span> {exercise.brief}{" "}
          <span className="text-muted">
            {t.workspace.techniqueInFocus} <span className="font-medium text-accent-strong">{exercise.technique}</span>.
          </span>
        </p>
      </div>

      {/* Translate */}
      <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
        <section aria-labelledby="source-label" className="card bg-surface-2 p-5 sm:p-7">
          <h2 id="source-label" className="eyebrow">
            {f(t.workspace.source, { language: t.labels.languages[source] })}
          </h2>
          <BidiText lang={source} className={cn("mt-4 text-ink", sourceClass)}>
            {exercise.sourceText}
          </BidiText>
        </section>

        <section aria-labelledby="target-label" className="card flex flex-col p-5 sm:p-7">
          <label id="target-label" htmlFor="translation" className="eyebrow">
            {f(t.workspace.yourTranslationIn, { language: t.labels.languages[target] })}
          </label>
          <textarea
            id="translation"
            lang={target}
            dir={target === "ar" ? "rtl" : "ltr"}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && text.trim() && !pending) submit();
            }}
            readOnly={Boolean(result)}
            rows={6}
            placeholder={target === "ar" ? "اكتب ترجمتك هنا…" : "Write your translation here…"}
            className={cn(
              "mt-3 min-h-44 w-full flex-1 resize-y rounded-xl border-0 bg-transparent p-0 text-ink placeholder:text-subtle focus:ring-0 focus:outline-none",
              targetClass,
              result && "text-muted",
            )}
          />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <span className="text-xs text-muted">
              {p(t.workspace.words, wordCount(text))}
              <span className="hidden sm:inline"> · {t.workspace.shortcut}</span>
            </span>
            {result ? (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  currentAttempt.current = null;
                  setResult(null);
                  setGrade(null);
                  setRating(null);
                }}
              >
                <RotateCcw className="size-4" aria-hidden /> {t.workspace.revise}
              </button>
            ) : (
              <button type="button" className="btn btn-primary" disabled={!text.trim() || pending} onClick={submit}>
                {pending ? t.workspace.checking : t.workspace.submit}
                <Send className="size-4 rtl:-scale-x-100" aria-hidden />
              </button>
            )}
          </div>
          {error && (
            <p role="alert" className="mt-3 rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger">
              {t.workspace.errors[error]}
            </p>
          )}
        </section>
      </div>

      {/* Review */}
      {result && (
        <div ref={reviewRef} className="animate-rise scroll-mt-24 space-y-6">
          <div className="flex items-center gap-3 pt-2">
            <span className="h-px flex-1 bg-line" />
            <span className="eyebrow">
              {t.workspace.review} · {reviewAccent}
            </span>
            <span className="h-px flex-1 bg-line" />
          </div>

          {grade && <GradeCard grade={grade} status={gradeStatus} source={source} target={target} />}

          {/* Suggested translations */}
          <section aria-labelledby="suggest-title" className="card p-5 sm:p-7">
            <h2 id="suggest-title" className="font-display text-2xl font-medium">
              {t.workspace.suggested}
            </h2>
            <p className="mt-1 text-sm text-muted">{t.workspace.suggestedHint}</p>
            <ol className="mt-5 space-y-4">
              {exercise.suggestions.map((s, i) => (
                <li key={i} className={cn("rounded-2xl p-4 sm:p-5", i === 0 ? "bg-panel text-cream-50" : "bg-canvas")}>
                  <p className={cn("text-xs font-semibold tracking-wider uppercase", i === 0 ? "text-teal-200" : "text-muted")}>
                    {i === 0 ? t.workspace.model : f(t.workspace.alternative, { n: i })}
                  </p>
                  <BidiText lang={target} className={cn("mt-2", targetClass)}>
                    {s}
                  </BidiText>
                </li>
              ))}
              <li className="rounded-2xl border border-dashed border-line-strong p-4 sm:p-5">
                <p className="text-xs font-semibold tracking-wider text-muted uppercase">{t.workspace.yours}</p>
                <BidiText lang={target} className={cn("mt-2 whitespace-pre-wrap", targetClass)}>
                  {text}
                </BidiText>
              </li>
            </ol>
          </section>

          <div className="grid gap-6 lg:grid-cols-5">
            {/* Translation choices */}
            <section aria-labelledby="choices-title" className="card p-5 sm:p-7 lg:col-span-3">
              <h2 id="choices-title" className="font-display text-2xl font-medium">
                {t.workspace.choices}
              </h2>
              <p className="mt-1 text-sm text-muted">{t.workspace.choicesHint}</p>
              <div className="mt-5 divide-y divide-line">
                {exercise.choices.map((choice, i) => (
                  <div key={i} className="py-4 first:pt-0 last:pb-0">
                    <BidiText
                      lang={source}
                      as="p"
                      className={cn("font-semibold text-ink", alignStart, source === "ar" ? "text-lg" : "text-lg italic")}
                    >
                      {choice.source}
                    </BidiText>
                    <ul className="mt-3 space-y-3">
                      {choice.options.map((o, j) => (
                        <li key={j} className="flex gap-3">
                          <span
                            className={cn(
                              "mt-1 flex size-5 shrink-0 items-center justify-center rounded-full",
                              o.avoid ? "bg-danger-soft text-danger" : "bg-accent-soft text-accent",
                            )}
                            aria-label={o.avoid ? t.common.avoid : t.common.works}
                          >
                            {o.avoid ? <X className="size-3" strokeWidth={3} /> : <Check className="size-3" strokeWidth={3} />}
                          </span>
                          <div className="min-w-0 flex-1">
                            <BidiText
                              lang={target}
                              as="span"
                              className={cn(
                                "block font-medium",
                                alignStart,
                                target === "ar" ? "text-lg" : "text-[1.05rem]",
                                o.avoid && "text-muted line-through decoration-danger/50",
                              )}
                            >
                              {o.text}
                            </BidiText>
                            {locale === "ar" && o.noteAr ? (
                              <span className="mt-0.5 block text-sm leading-relaxed text-muted" data-testid="choice-note">
                                <ArabicNoteText text={o.noteAr} />
                              </span>
                            ) : (
                              <span
                                lang="en"
                                dir="ltr"
                                className={cn("mt-0.5 block text-sm text-muted", alignStart)}
                                data-testid="choice-note"
                              >
                                <NoteText text={o.note} />
                              </span>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <div className="space-y-6 lg:col-span-2">
              {/* Key terms */}
              <section aria-labelledby="terms-title" className="card p-5 sm:p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 id="terms-title" className="font-semibold">
                    {t.workspace.keyTerms}
                  </h2>
                  <span className="text-sm font-semibold text-accent">
                    {f(t.workspace.termsScore, {
                      matched: result.terms.filter((term) => term.matched).length,
                      total: result.terms.length,
                    })}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted">{t.workspace.termsHint}</p>
                <ul className="mt-4 space-y-3">
                  {result.terms.map((term, i) => (
                    <li key={i} className="flex gap-3">
                      {term.matched ? (
                        <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2.5} aria-label={t.workspace.found} />
                      ) : (
                        <CircleDashed className="mt-1 size-4 shrink-0 text-subtle" aria-label={t.workspace.notFound} />
                      )}
                      <div className="min-w-0 text-sm">
                        <BidiText lang={source} as="span" className={cn("font-medium", source === "en" && "not-italic")}>
                          {term.source}
                        </BidiText>
                        <span className="mx-1.5 inline-block text-subtle rtl:-scale-x-100">→</span>
                        <BidiText lang={target} as="span" className="text-muted">
                          {term.accepted.slice(0, 3).join(target === "ar" ? "، " : ", ")}
                        </BidiText>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Self-assessment */}
              <section aria-labelledby="rate-title" className="card p-5 sm:p-6">
                <h2 id="rate-title" className="font-semibold">
                  {t.workspace.rateTitle}
                </h2>
                <div role="radiogroup" aria-labelledby="rate-title" className="mt-4 grid gap-2">
                  {RATINGS.map((r) => (
                    <button
                      key={r.value}
                      type="button"
                      role="radio"
                      aria-checked={rating === r.value}
                      onClick={() => rate(r.value)}
                      className={cn(
                        "flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-start transition-colors",
                        rating === r.value ? "border-strong bg-strong text-on-strong" : "border-line hover:border-line-strong",
                      )}
                    >
                      <span className="font-medium">{r.label}</span>
                      <span className={cn("text-xs", rating === r.value ? "text-on-strong-muted" : "text-muted")}>{r.hint}</span>
                    </button>
                  ))}
                </div>
                {rating && (
                  <p className="mt-3 animate-fade text-sm text-accent">
                    {rating === 3 ? t.workspace.rateGreat : t.workspace.rateNoted}
                  </p>
                )}
              </section>

              <div className="flex flex-wrap gap-3">
                {next ? (
                  <Link href={href(`/lab/${next.slug}`)} className="btn btn-accent flex-1">
                    {f(t.workspace.next, { title: next.title })} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />
                  </Link>
                ) : (
                  <Link href={href("/lab")} className="btn btn-accent flex-1">
                    {t.workspace.backToLab} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
