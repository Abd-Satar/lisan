import type { Locale } from "./config";

/** Plural forms by CLDR category. Arabic uses all six; English needs only one and other. */
export type Plural = { zero?: string; one?: string; two?: string; few?: string; many?: string; other: string };

/** Marks an entry as plural forms, so English and Arabic dictionaries share one type. */
export const pl = (forms: Plural): Plural => forms;

type Vars = Record<string, string | number>;

/** Fills {name} placeholders. */
export function fmt(template: string, vars?: Vars): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in vars ? String(vars[key]) : match));
}

const numberCache = new Map<Locale, Intl.NumberFormat>();

/** A number with the locale’s digit grouping. Arabic keeps Western digits, as the rest of the app does. */
export function formatNumber(locale: Locale, n: number): string {
  let format = numberCache.get(locale);
  if (!format) {
    format = new Intl.NumberFormat(locale === "ar" ? "ar-u-nu-latn" : "en");
    numberCache.set(locale, format);
  }
  return format.format(n);
}

const rulesCache = new Map<Locale, Intl.PluralRules>();

/** Chooses the plural form for n and fills {count} and any other placeholders. */
export function plural(locale: Locale, forms: Plural, n: number, vars?: Vars): string {
  let rules = rulesCache.get(locale);
  if (!rules) {
    rules = new Intl.PluralRules(locale);
    rulesCache.set(locale, rules);
  }
  // An explicit zero form wins in either language ("No words yet" reads better than "0 words").
  const category = n === 0 && forms.zero ? "zero" : rules.select(n);
  const template = forms[category as keyof Plural] ?? forms.other;
  return fmt(template, { count: formatNumber(locale, n), ...vars });
}
