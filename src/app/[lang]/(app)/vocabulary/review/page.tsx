import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { ChevronLeft } from "lucide-react";
import { requireUser } from "@/lib/session";
import { getReviewQueue, getVocabularySummary } from "@/lib/data";
import { getI18n } from "@/i18n/server";
import { REVIEW_DIRECTION_COOKIE, directionsFor, resolveReviewDirection } from "@/lib/review-direction";
import { DirectionSwitch } from "./direction-switch";
import { ReviewSession } from "./review-session";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.meta.review };
}

export default async function ReviewPage({ searchParams }: { searchParams: Promise<{ dir?: string }> }) {
  const [user, { t, href }, search, jar] = await Promise.all([requireUser(), getI18n(), searchParams, cookies()]);
  const direction = resolveReviewDirection(search.dir, jar.get(REVIEW_DIRECTION_COOKIE)?.value);
  const [queue, summary] = await Promise.all([
    getReviewQueue(user.id, directionsFor(direction)),
    getVocabularySummary(user.id),
  ]);
  const due = {
    "en-ar": summary.due.EN_AR,
    "ar-en": summary.due.AR_EN,
    mixed: summary.due.EN_AR + summary.due.AR_EN,
  };

  return (
    <div className="mx-auto max-w-2xl">
      <Link href={href("/vocabulary")} className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-ink">
        <ChevronLeft className="size-4 rtl:rotate-180" aria-hidden /> {t.review.back}
      </Link>
      <h1 className="mt-4 font-display text-3xl font-medium tracking-tight sm:text-4xl">{t.review.title}</h1>
      <DirectionSwitch current={direction} due={due} />
      {/* A new direction is a new session. */}
      <ReviewSession
        key={direction}
        cards={queue.map((w) => ({
          id: w.id,
          direction: w.direction,
          english: w.english,
          arabic: w.arabic,
          arabicAlt: w.arabicAlt,
          partOfSpeech: w.partOfSpeech,
          ipa: w.ipa,
          pronunciation: w.pronunciation,
          definition: w.definition,
          definitionAr: w.definitionAr,
          exampleEn: w.exampleEn,
          exampleAr: w.exampleAr,
          box: w.box,
        }))}
      />
    </div>
  );
}
