"use client";

import { Suspense, useSyncExternalStore } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Monitor, Moon, Sun } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { localePath, stripLocale, type Locale } from "@/i18n/config";
import { THEME_KEY } from "@/lib/theme";
import { cn } from "@/lib/cn";

// ───────────────────────── Theme ─────────────────────────

type ThemeChoice = "light" | "dark" | "system";
const CHANGE_EVENT = "lisan-theme-change";
const darkQuery = () => window.matchMedia("(prefers-color-scheme: dark)");

function readChoice(): ThemeChoice {
  try {
    const value = window.localStorage.getItem(THEME_KEY);
    return value === "light" || value === "dark" ? value : "system";
  } catch {
    return "system";
  }
}

function readResolved(): "light" | "dark" {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function subscribe(onChange: () => void) {
  const query = darkQuery();
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  query.addEventListener("change", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
    query.removeEventListener("change", onChange);
  };
}

function setChoice(choice: ThemeChoice) {
  try {
    if (choice === "system") window.localStorage.removeItem(THEME_KEY);
    else window.localStorage.setItem(THEME_KEY, choice);
  } catch {
    // Private mode: the choice applies to this page only.
  }
  const theme = choice === "system" ? (darkQuery().matches ? "dark" : "light") : choice;
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.style.colorScheme = theme;
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

// Both hooks report the light default on the server and during hydration, then the real value.
const useThemeChoice = () => useSyncExternalStore(subscribe, readChoice, () => "system" as const);
const useResolvedTheme = () => useSyncExternalStore(subscribe, readResolved, () => "light" as const);

/** One button that switches between light and dark. */
export function ThemeToggle({ className }: { className?: string }) {
  const { t } = useI18n();
  const theme = useResolvedTheme();
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={() => setChoice(next)}
      aria-label={next === "dark" ? t.prefs.toDark : t.prefs.toLight}
      title={next === "dark" ? t.prefs.toDark : t.prefs.toLight}
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-sunken hover:text-ink",
        className,
      )}
    >
      {theme === "dark" ? <Sun className="size-[1.1rem]" aria-hidden /> : <Moon className="size-[1.1rem]" aria-hidden />}
    </button>
  );
}

const segment =
  "flex min-h-10 flex-1 items-center justify-center gap-2 rounded-full px-3 text-sm font-medium transition-colors";
const segmentOn = "bg-strong text-on-strong";
const segmentOff = "text-muted hover:text-ink";

/** Light, dark or system, for the profile page. */
export function ThemeSelect() {
  const { t } = useI18n();
  const choice = useThemeChoice();
  const options = [
    { value: "light", label: t.prefs.light, icon: Sun },
    { value: "dark", label: t.prefs.dark, icon: Moon },
    { value: "system", label: t.prefs.system, icon: Monitor },
  ] as const;
  return (
    <div role="radiogroup" aria-label={t.prefs.theme} className="flex gap-1 rounded-full border border-line bg-surface-2 p-1">
      {options.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={choice === value}
          onClick={() => setChoice(value)}
          className={cn(segment, choice === value ? segmentOn : segmentOff)}
        >
          <Icon className="size-4" aria-hidden />
          {label}
        </button>
      ))}
    </div>
  );
}

// ───────────────────────── Language ─────────────────────────

const LANGUAGE_NAMES: Record<Locale, string> = { en: "English", ar: "العربية" };

/** The same page in another language. Reads the URL, so it streams in after the static shell. */
function useLocaleHref(target: Locale) {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  return localePath(target, stripLocale(pathname)) + (search ? `?${search}` : "");
}

function LanguageLink({ target, className, live }: { target: Locale; className?: string; live?: boolean }) {
  const { t } = useI18n();
  const LinkTag = live ? LiveAnchor : StaticAnchor;
  return (
    <LinkTag target={target} className={className} title={t.prefs.switchLanguage}>
      {LANGUAGE_NAMES[target]}
    </LinkTag>
  );
}

type AnchorProps = { target: Locale; className?: string; title: string; children: React.ReactNode };

// A full page load, because the whole document changes language and direction.
function StaticAnchor({ target, className, title, children }: AnchorProps) {
  return (
    <a href={localePath(target, "/")} hrefLang={target} lang={target} title={title} className={className}>
      {children}
    </a>
  );
}

function LiveAnchor({ target, className, title, children }: AnchorProps) {
  return (
    <a href={useLocaleHref(target)} hrefLang={target} lang={target} title={title} className={className}>
      {children}
    </a>
  );
}

/** A compact link to the other language, for headers. */
export function LanguageSwitch({ className }: { className?: string }) {
  const { locale } = useI18n();
  const target: Locale = locale === "ar" ? "en" : "ar";
  const style = cn(
    "inline-flex min-h-9 shrink-0 items-center rounded-full px-3 text-sm font-medium text-muted transition-colors hover:bg-sunken hover:text-ink",
    className,
  );
  return (
    <Suspense fallback={<LanguageLink target={target} className={style} />}>
      <LanguageLink target={target} className={style} live />
    </Suspense>
  );
}

/** Both languages side by side, for the profile page. */
export function LanguageSelect() {
  const { t, locale } = useI18n();
  const item = (target: Locale, live: boolean) =>
    target === locale ? (
      <span key={target} aria-current="true" lang={target} className={cn(segment, segmentOn)}>
        {LANGUAGE_NAMES[target]}
      </span>
    ) : (
      <LanguageLink key={target} target={target} live={live} className={cn(segment, segmentOff)} />
    );
  const row = (live: boolean) => (
    <div role="group" aria-label={t.prefs.language} className="flex gap-1 rounded-full border border-line bg-surface-2 p-1">
      {(["en", "ar"] as const).map((l) => item(l, live))}
    </div>
  );
  return <Suspense fallback={row(false)}>{row(true)}</Suspense>;
}
