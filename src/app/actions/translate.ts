"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { lookupWords } from "@/lib/data";
import { aiEnabled } from "@/lib/ai";
import { aiTranslate } from "@/lib/translate-ai";
import {
  AI_TRANSLATIONS_PER_HOUR,
  MAX_TRANSLATE_CHARS,
  detectDirection,
  isLookup,
  type TranslateDirection,
  type TranslatorNote,
} from "@/lib/translate";
import { toWordView, type WordView } from "@/lib/word-view";
import { isLocale, type Locale } from "@/i18n/config";
import { DICTIONARIES } from "@/i18n/server";

const translateSchema = z.object({
  text: z.string().trim().min(1, "empty").max(MAX_TRANSLATE_CHARS, "tooLong"),
  direction: z.enum(["EN_AR", "AR_EN"]),
  locale: z.string(),
});

export type TranslationItem = {
  id: string;
  direction: TranslateDirection;
  sourceText: string;
  translation: string;
  alternatives: string[];
  notes: TranslatorNote[];
  /** The interface language the notes were written in. */
  notesLocale: Locale;
};

/**
 * done: Claude translated it. unavailable: the server has no AI credentials. limit: the learner
 * reached the hourly limit. failed: Claude could not translate it this time.
 */
export type AiStatus = "done" | "unavailable" | "limit" | "failed";

export type TranslateResult =
  | { ok: false; reason: "empty" | "tooLong" }
  | {
      ok: true;
      /** The direction used: the text's own script wins over the one chosen. */
      direction: TranslateDirection;
      /** Word-bank entries, for a word or short phrase. */
      words: WordView[];
      aiStatus: AiStatus;
      translation: TranslationItem | null;
    };

export async function translateText(input: {
  text: string;
  direction: TranslateDirection;
  locale: string;
}): Promise<TranslateResult> {
  const user = await requireUser();
  const parsed = translateSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, reason: parsed.error.issues[0]?.message === "tooLong" ? "tooLong" : "empty" };
  }
  const { text } = parsed.data;
  const locale: Locale = isLocale(parsed.data.locale) ? parsed.data.locale : "en";
  const direction = detectDirection(text) ?? parsed.data.direction;

  const words = isLookup(text)
    ? (await lookupWords(user.id, text, direction)).map((w) => toWordView(w, DICTIONARIES[locale].labels.subjects))
    : [];

  let aiStatus: AiStatus = "unavailable";
  let translation: TranslationItem | null = null;
  if (aiEnabled()) {
    const recent = await prisma.translation.count({
      where: { userId: user.id, createdAt: { gte: new Date(Date.now() - 60 * 60 * 1000) } },
    });
    if (recent >= AI_TRANSLATIONS_PER_HOUR) {
      aiStatus = "limit";
    } else {
      const outcome = await aiTranslate({ text, direction, locale });
      if (outcome.ok) {
        const saved = await prisma.translation.create({
          data: { userId: user.id, direction, sourceText: text, ...outcome.result, notesLocale: locale },
          select: { id: true },
        });
        aiStatus = "done";
        translation = { id: saved.id, direction, sourceText: text, ...outcome.result, notesLocale: locale };
      } else {
        aiStatus = outcome.reason;
      }
    }
  }

  return { ok: true, direction, words, aiStatus, translation };
}

/** Deletes one of the learner's saved translations, or all of them when no id is given. */
export async function deleteTranslations(input: { id?: string } = {}): Promise<{ ok: boolean }> {
  const user = await requireUser();
  const id = typeof input.id === "string" && input.id ? input.id : undefined;
  await prisma.translation.deleteMany({ where: { userId: user.id, ...(id ? { id } : {}) } });
  return { ok: true };
}
