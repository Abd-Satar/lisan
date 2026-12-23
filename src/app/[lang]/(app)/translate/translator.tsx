"use client";

import { useRef, useState, useTransition } from "react";
import { ArrowRightLeft, Check, Copy, Info, Loader2, Sparkles, Trash2, X } from "lucide-react";
import {
  deleteTranslations,
  translateText,
  type AiStatus,
  type TranslationItem,
} from "@/app/actions/translate";
import { WordCard } from "@/app/[lang]/(app)/vocabulary/word-card";
import { SpeakButton } from "@/components/speak-button";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";
import {
  AI_TRANSLATIONS_PER_HOUR,
  MAX_TRANSLATE_CHARS,
  detectDirection,
  isLookup,
  sourceLang,
  targetLang,
  type TranslateDirection,
} from "@/lib/translate";
import type { WordView } from "@/lib/word-view";

const DIRECTIONS: TranslateDirection[] = ["EN_AR", "AR_EN"];
const dirOf = (lang: "en" | "ar") => (lang === "ar" ? "rtl" : "ltr");
const SPEECH_LANG = { en: "en-GB", ar: "ar-EG" } as const;

/** What the output pane shows. */
type Output =
  | { kind: "idle" }
  | { kind: "ai"; item: TranslationItem }
  /** No AI translation, but the word bank has the word: its equivalent stands in. */
  | { kind: "bank"; direction: TranslateDirection; text: string; alternatives: string[] }
  | { kind: "message"; status: Exclude<AiStatus, "done"> | "error" | "notInBank" };

export function Translator({
  aiAvailable,
  initialText,
  initialDirection,
  recent,
}: {
  aiAvailable: boolean;
  initialText: string;
  initialDirection: TranslateDirection;
  recent: TranslationItem[];
}) {
  const { t, f, n, locale, alignStart } = useI18n();
  const [direction, setDirection] = useState<TranslateDirection>(initialDirection);
  const [text, setText] = useState(initialText);
  const [output, setOutput] = useState<Output>({ kind: "idle" });
  const [words, setWords] = useState<WordView[]>([]);
  const [history, setHistory] = useState(recent);
  const [inputError, setInputError] = useState<"empty" | "tooLong" | null>(null);
  const [pending, startTransition] = useTransition();
  const [longWait, setLongWait] = useState(false);
  const source = useRef<HTMLTextAreaElement>(null);

  const from = sourceLang(direction);
  const to = targetLang(direction);
  const tooLong = text.length > MAX_TRANSLATE_CHARS;

  function onTextChange(value: string) {
    setText(value);
    setInputError(null);
    // Follow the script being typed, so Arabic text is never sent as English.
    const detected = detectDirection(value);
    if (detected && detected !== direction) setDirection(detected);
  }

  function swap() {
    const next = direction === "EN_AR" ? "AR_EN" : "EN_AR";
    // Translating back: the translation becomes the new source.
    if (output.kind === "ai") setText(output.item.translation);
    else if (output.kind === "bank") setText(output.text);
    setDirection(next);
    setOutput({ kind: "idle" });
    setWords([]);
    source.current?.focus();
  }

  function submit() {
    const value = text.trim();
    if (!value) return setInputError("empty");
    if (value.length > MAX_TRANSLATE_CHARS) return setInputError("tooLong");
    setLongWait(!isLookup(value) && value.length > 400);
    startTransition(async () => {
      try {
        const res = await translateText({ text: value, direction, locale });
        if (!res.ok) {
          setInputError(res.reason);
          return;
        }
        setDirection(res.direction);
        setWords(res.words);
        if (res.translation) {
          const item = res.translation;
          setOutput({ kind: "ai", item });
          setHistory((h) => [item, ...h.filter((x) => x.id !== item.id)].slice(0, 10));
        } else if (res.words.length > 0 && res.aiStatus !== "limit") {
          const top = res.words[0];
          setOutput(
            res.direction === "EN_AR"
              ? { kind: "bank", direction: res.direction, text: top.arabic, alternatives: top.arabicAlt }
              : { kind: "bank", direction: res.direction, text: top.english, alternatives: top.synonyms.slice(0, 3) },
          );
        } else if (res.aiStatus === "unavailable" && isLookup(value)) {
          setOutput({ kind: "message", status: "notInBank" });
        } else {
          setOutput({ kind: "message", status: res.aiStatus as Exclude<AiStatus, "done"> });
        }
      } catch {
        setOutput({ kind: "message", status: "error" });
      }
    });
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      submit();
    }
  }

  function show(item: TranslationItem) {
    setDirection(item.direction);
    setText(item.sourceText);
    setOutput({ kind: "ai", item });
    setWords([]);
    setInputError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function remove(id?: string) {
    const before = history;
    setHistory(id ? history.filter((h) => h.id !== id) : []);
    const res = await deleteTranslations(id ? { id } : {}).catch(() => ({ ok: false }));
    if (!res.ok) setHistory(before);
  }

  const messages: Record<Exclude<Output, { kind: "idle" | "ai" | "bank" }>["status"], string> = {
    unavailable: t.translator.unavailable,
    limit: f(t.translator.limit, { count: AI_TRANSLATIONS_PER_HOUR }),
    failed: t.translator.failed,
    error: t.translator.error,
    notInBank: `${t.translator.notInBank} ${t.translator.unavailable}`,
  };

  return (
    <div className="mt-6 space-y-6">
      <section className="card overflow-hidden" aria-label={t.meta.translator}>
        {/* Direction */}
        <div className="flex items-center gap-2 border-b border-line bg-surface-2 p-2 sm:p-3">
          <div role="group" aria-label={t.translator.direction} className="flex flex-1 gap-1 rounded-full bg-sunken p-1">
            {DIRECTIONS.map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={direction === d}
                onClick={() => {
                  if (d !== direction) swap();
                }}
                className={cn(
                  "flex-1 rounded-full px-3 py-2 text-sm font-medium transition-colors",
                  direction === d ? "bg-strong text-on-strong" : "text-muted hover:text-ink",
                )}
              >
                {t.review.directions[d === "EN_AR" ? "en-ar" : "ar-en"]}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={swap}
            aria-label={t.translator.swap}
            title={t.translator.swap}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            <ArrowRightLeft className="size-4" aria-hidden />
          </button>
        </div>

        <div className="grid lg:grid-cols-2">
          {/* Source */}
          <div className="flex flex-col p-4 sm:p-5">
            <label htmlFor="source-text" className="text-xs font-semibold tracking-wider text-subtle uppercase">
              {t.translator.sourceLabel} · {t.labels.languages[from]}
            </label>
            <textarea
              id="source-text"
              ref={source}
              lang={from}
              dir={dirOf(from)}
              value={text}
              onChange={(e) => onTextChange(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder={t.translator.placeholder}
              rows={8}
              aria-invalid={Boolean(inputError) || tooLong}
              aria-describedby="source-help"
              className={cn(
                "mt-2 min-h-48 w-full flex-1 resize-y rounded-xl border border-line bg-surface p-3.5 leading-relaxed focus:border-accent focus:outline-none",
                from === "ar" ? "text-xl leading-loose" : "text-lg",
              )}
            />
            <div id="source-help" className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className={cn(tooLong || inputError ? "text-danger" : "text-muted")} role={inputError ? "alert" : undefined}>
                {inputError === "empty"
                  ? t.translator.empty
                  : inputError === "tooLong" || tooLong
                    ? f(t.translator.tooLong, { max: n(MAX_TRANSLATE_CHARS) })
                    : f(t.translator.counter, { count: n(text.length), max: n(MAX_TRANSLATE_CHARS) })}
              </span>
              <span className="hidden text-subtle sm:inline">{t.translator.shortcut}</span>
            </div>
            <button type="button" onClick={submit} disabled={pending || tooLong} className="btn btn-primary mt-3 min-h-12 text-base">
              {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Sparkles className="size-4" aria-hidden />}
              {pending ? t.translator.translating : t.translator.translate}
            </button>
          </div>

          {/* Output */}
          <div
            className="flex flex-col border-t border-line bg-surface-2/60 p-4 sm:p-5 lg:border-t-0 lg:border-s"
            aria-live="polite"
            aria-busy={pending}
          >
            <p className="text-xs font-semibold tracking-wider text-subtle uppercase">
              {t.translator.resultLabel} · {t.labels.languages[to]}
            </p>
            <div className="mt-2 flex-1" data-testid="translation-output">
              {pending ? (
                <div className="space-y-3 pt-1">
                  <p className="text-sm text-muted">{longWait ? t.translator.translatingLong : t.translator.translating}</p>
                  {[90, 75, 82].map((w) => (
                    <div key={w} className="h-4 animate-pulse rounded bg-sunken" style={{ width: `${w}%` }} />
                  ))}
                </div>
              ) : output.kind === "ai" || output.kind === "bank" ? (
                <Result
                  target={targetLang(output.kind === "ai" ? output.item.direction : output.direction)}
                  text={output.kind === "ai" ? output.item.translation : output.text}
                  alternatives={output.kind === "ai" ? output.item.alternatives : output.alternatives}
                  fromBank={output.kind === "bank"}
                />
              ) : output.kind === "message" ? (
                <p role="status" className="flex gap-2.5 rounded-xl border border-line bg-surface p-3.5 text-sm text-muted">
                  <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
                  {messages[output.status]}
                </p>
              ) : (
                <p className="text-muted">{t.translator.resultPlaceholder}</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {output.kind === "ai" && output.item.notes.length > 0 && !pending && (
        <section aria-labelledby="notes-title" className="card p-4 sm:p-5">
          <h2 id="notes-title" className="font-display text-xl font-medium">
            {t.translator.notes}
          </h2>
          <ol className="mt-3 space-y-3">
            {output.item.notes.map((note, i) => {
              const noteSource = sourceLang(output.item.direction);
              const noteTarget = targetLang(output.item.direction);
              return (
                <li key={i} className="rounded-xl bg-surface-2 p-3.5">
                  <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <bdi lang={noteSource} className="font-medium">
                      {note.source}
                    </bdi>
                    <span aria-hidden className="text-faint rtl:-scale-x-100">
                      →
                    </span>
                    <bdi lang={noteTarget} className="font-semibold text-accent-strong">
                      {note.rendering}
                    </bdi>
                  </p>
                  <p
                    lang={output.item.notesLocale}
                    dir={dirOf(output.item.notesLocale)}
                    className={cn("mt-1 text-sm text-muted", alignStart)}
                  >
                    {note.explanation}
                  </p>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {words.length > 0 && !pending && (
        <section aria-labelledby="bank-title">
          <h2 id="bank-title" className="font-display text-xl font-medium">
            {t.translator.bank}
          </h2>
          <div className="mt-3 grid items-start gap-3 lg:grid-cols-2">
            {words.map((w) => (
              <WordCard key={w.id} word={w} />
            ))}
          </div>
        </section>
      )}

      {aiAvailable && (
        <p className="flex max-w-3xl gap-2 text-xs leading-relaxed text-muted">
          <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          {t.translator.aiHint}
        </p>
      )}

      <History items={history} onShow={show} onRemove={remove} />
    </div>
  );
}

function Result({
  target,
  text,
  alternatives,
  fromBank,
}: {
  target: "en" | "ar";
  text: string;
  alternatives: string[];
  fromBank: boolean;
}) {
  const { t, alignStart } = useI18n();
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be refused; the text is still there to select.
    }
  }

  return (
    <div className="animate-fade">
      {fromBank && <p className="mb-2 text-xs font-medium text-accent">{t.translator.fromBank}</p>}
      <p
        lang={target}
        dir={dirOf(target)}
        className={cn(
          "whitespace-pre-wrap text-ink",
          alignStart,
          target === "ar" ? "text-[1.4rem] leading-[1.9]" : "font-display text-xl leading-relaxed",
        )}
      >
        {text}
      </p>
      {alternatives.length > 0 && (
        <p className="mt-3 text-sm text-muted">
          {t.translator.alternatives}{" "}
          <span lang={target} dir={dirOf(target)} className="text-base text-ink">
            {alternatives.join(target === "ar" ? "، " : ", ")}
          </span>
        </p>
      )}
      <div className="mt-4 flex items-center gap-2">
        <button type="button" onClick={copy} className="btn btn-secondary px-3.5 py-2 text-sm">
          {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
          {copied ? t.translator.copied : t.translator.copy}
        </button>
        <SpeakButton text={text} lang={SPEECH_LANG[target]} label={t.translator.listen} />
      </div>
    </div>
  );
}

function History({
  items,
  onShow,
  onRemove,
}: {
  items: TranslationItem[];
  onShow: (item: TranslationItem) => void;
  onRemove: (id?: string) => void;
}) {
  const { t, alignStart } = useI18n();
  const [confirming, setConfirming] = useState(false);

  return (
    <section aria-labelledby="recent-title" className="pt-2">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="recent-title" className="font-display text-xl font-medium">
          {t.translator.recent}
        </h2>
        {items.length > 0 &&
          (confirming ? (
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="text-muted">{t.translator.confirmClear}</span>
              <button
                type="button"
                className="btn btn-secondary px-3 py-1.5 text-sm text-danger"
                onClick={() => {
                  setConfirming(false);
                  onRemove();
                }}
              >
                {t.translator.confirmYes}
              </button>
              <button type="button" className="btn btn-ghost px-3 py-1.5 text-sm" onClick={() => setConfirming(false)}>
                {t.translator.cancel}
              </button>
            </div>
          ) : (
            <button type="button" className="btn btn-ghost px-3 py-1.5 text-sm" onClick={() => setConfirming(true)}>
              <Trash2 className="size-4" aria-hidden /> {t.translator.clearAll}
            </button>
          ))}
      </div>
      {items.length === 0 ? (
        <p className="mt-2 text-sm text-muted">{t.translator.recentEmpty}</p>
      ) : (
        <ul className="mt-3 grid gap-3 lg:grid-cols-2">
          {items.map((item) => {
            const from = sourceLang(item.direction);
            const to = targetLang(item.direction);
            return (
              <li key={item.id} className="card flex items-start gap-2 p-1">
                <button
                  type="button"
                  onClick={() => onShow(item)}
                  aria-label={t.translator.open}
                  className="min-w-0 flex-1 rounded-[calc(var(--radius-card)-4px)] p-3 text-start transition-colors hover:bg-surface-2"
                >
                  <span className="block text-xs font-medium text-subtle">{t.labels.directions[item.direction]}</span>
                  <span lang={from} dir={dirOf(from)} className={cn("mt-1 line-clamp-2 block", alignStart)}>
                    {item.sourceText}
                  </span>
                  <span
                    lang={to}
                    dir={dirOf(to)}
                    className={cn("mt-1 line-clamp-2 block text-accent-strong", alignStart)}
                  >
                    {item.translation}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  aria-label={t.translator.remove}
                  className="m-2 inline-flex size-8 shrink-0 items-center justify-center rounded-full text-subtle hover:bg-sunken hover:text-ink"
                >
                  <X className="size-4" aria-hidden />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
