import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./config";
import { createI18n } from "./i18n";
import { en } from "./dictionaries/en";
import { ar } from "./dictionaries/ar";

export const DICTIONARIES = { en, ar } as const;

/** The locale of the current route, from the [lang] segment. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!isLocale(value)) notFound();
  return value;
}

/**
 * Translations for Server Components. `alt` is the other language's dictionary,
 * used for the bilingual accents beside headings.
 */
export async function getI18n() {
  const locale = await getLocale();
  const altLocale: Locale = locale === "ar" ? "en" : "ar";
  return { ...createI18n(locale, DICTIONARIES[locale]), alt: DICTIONARIES[altLocale], altLocale };
}

export type ServerI18n = Awaited<ReturnType<typeof getI18n>>;
