"use client";

import { createContext, use, useMemo } from "react";
import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";
import { createI18n, type I18n } from "./i18n";

const I18nContext = createContext<I18n | null>(null);

/** Gives Client Components the current language. The root layout passes only that language's dictionary. */
export function I18nProvider({
  locale,
  dictionary,
  children,
}: {
  locale: Locale;
  dictionary: Dictionary;
  children: React.ReactNode;
}) {
  const value = useMemo(() => createI18n(locale, dictionary), [locale, dictionary]);
  return <I18nContext value={value}>{children}</I18nContext>;
}

export function useI18n(): I18n {
  const value = use(I18nContext);
  if (!value) throw new Error("useI18n must be used inside <I18nProvider>.");
  return value;
}
