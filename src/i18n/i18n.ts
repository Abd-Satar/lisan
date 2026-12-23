import { dirOf, localePath, type Locale } from "./config";
import { fmt, formatNumber, plural, type Plural } from "./format";
import type { Dictionary } from "./dictionaries/en";

/** Everything a component needs to render in one language. Works on the server and in the browser. */
export function createI18n(locale: Locale, t: Dictionary) {
  const dir = dirOf(locale);
  return {
    locale,
    dir,
    t,
    /** Fills {placeholders}. */
    f: fmt,
    /** Chooses a plural form by count. */
    p: (forms: Plural, n: number, vars?: Record<string, string | number>) => plural(locale, forms, n, vars),
    /** Formats a number with the locale’s digit grouping. */
    n: (value: number) => formatNumber(locale, value),
    /** Prefixes an app path with the current locale. */
    href: (path: string) => localePath(locale, path),
    /**
     * Aligns text that sets its own dir (say, an Arabic line in the English interface)
     * to the start edge of the page rather than the start edge of its own language.
     */
    alignStart: dir === "rtl" ? "text-right" : "text-left",
  };
}

export type I18n = ReturnType<typeof createI18n>;
