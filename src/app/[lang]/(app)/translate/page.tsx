import type { Metadata } from "next";
import { requireUser } from "@/lib/session";
import { listTranslations } from "@/lib/data";
import { aiEnabled } from "@/lib/ai";
import { getI18n } from "@/i18n/server";
import { isLocale } from "@/i18n/config";
import { MAX_TRANSLATE_CHARS, detectDirection, type TranslatorNote } from "@/lib/translate";
import type { TranslationItem } from "@/app/actions/translate";
import { Translator } from "./translator";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.meta.translator };
}

export default async function TranslatePage({ searchParams }: { searchParams: Promise<{ text?: string }> }) {
  const [user, { t, alt }, search] = await Promise.all([requireUser(), getI18n(), searchParams]);
  const recent = await listTranslations(user.id);
  // ?text= opens the Translator with a text filled in, e.g. from a link elsewhere in the app.
  const initialText = typeof search.text === "string" ? search.text.slice(0, MAX_TRANSLATE_CHARS) : "";

  return (
    <div>
      <header className="animate-rise">
        <p className="eyebrow">
          {t.meta.translator} · {alt.meta.translator}
        </p>
        <h1 className="mt-2 font-display text-4xl font-medium tracking-tight sm:text-5xl">{t.translator.title}</h1>
        <p className="mt-3 max-w-2xl text-muted">{t.translator.intro}</p>
      </header>
      <Translator
        aiAvailable={aiEnabled()}
        initialText={initialText}
        initialDirection={detectDirection(initialText) ?? "EN_AR"}
        recent={recent.map(
          (r): TranslationItem => ({
            id: r.id,
            direction: r.direction,
            sourceText: r.sourceText,
            translation: r.translation,
            alternatives: r.alternatives,
            notes: r.notes as TranslatorNote[],
            notesLocale: isLocale(r.notesLocale) ? r.notesLocale : "en",
          }),
        )}
      />
    </div>
  );
}
