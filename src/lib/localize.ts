import type { Locale } from "@/i18n/config";

/** Picks the Arabic version of a content field in the Arabic interface, falling back to English. */
export function localized(locale: Locale, english: string, arabic: string | null | undefined): string {
  return locale === "ar" && arabic ? arabic : english;
}
