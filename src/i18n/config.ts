export const LOCALES = ["en", "ar"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

/** Cookie that remembers the last language the visitor used. */
export const LOCALE_COOKIE = "lisan-locale";

export const isLocale = (value: unknown): value is Locale => LOCALES.includes(value as Locale);

export const dirOf = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");

/**
 * The BCP 47 tag used for dates and numbers. Arabic keeps Western digits, so numbers read
 * the same in counts, scores and dates as everywhere else in the app.
 */
export const intlLocale = (locale: Locale) => (locale === "ar" ? "ar-EG-u-nu-latn" : "en-GB");

/** Prefixes an app path with the locale: localePath("ar", "/lab") → "/ar/lab". */
export function localePath(locale: Locale, path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}

/** Removes a leading locale segment: "/ar/lab?x=1" → "/lab?x=1". */
export function stripLocale(path: string): string {
  const match = path.match(/^\/(en|ar)(?=\/|\?|$)/);
  if (!match) return path;
  const rest = path.slice(match[0].length);
  return rest === "" || rest.startsWith("?") ? `/${rest}` : rest;
}

/** Chooses a locale from an Accept-Language header: Arabic if preferred over English, else English. */
export function negotiateLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return DEFAULT_LOCALE;
  const ranked = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { tag } of ranked) {
    if (tag.startsWith("ar")) return "ar";
    if (tag.startsWith("en")) return "en";
  }
  return DEFAULT_LOCALE;
}
