"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";
import { REVIEW_DIRECTIONS, rememberReviewDirection, type ReviewDirection } from "@/lib/review-direction";

/**
 * Chooses which cards to review. Each direction has its own schedule, so switching loads
 * that direction's due cards from the server; the count beside each choice says how many.
 */
export function DirectionSwitch({ current, due }: { current: ReviewDirection; due: Record<ReviewDirection, number> }) {
  const { t } = useI18n();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function choose(next: ReviewDirection) {
    rememberReviewDirection(next);
    const url = new URL(window.location.href);
    url.searchParams.set("dir", next);
    startTransition(() => router.replace(url.pathname + url.search, { scroll: false }));
  }

  return (
    <fieldset className={cn("mt-6 transition-opacity", pending && "opacity-60")} aria-busy={pending}>
      <legend className="sr-only">{t.review.directionLabel}</legend>
      <div className="flex w-full gap-1 rounded-full bg-sunken p-1 sm:inline-flex sm:w-auto">
        {REVIEW_DIRECTIONS.map((d) => (
          <label key={d} className="flex-1 cursor-pointer sm:flex-none">
            <input
              type="radio"
              name="review-direction"
              value={d}
              checked={current === d}
              onChange={() => choose(d)}
              className="peer sr-only"
            />
            <span className="flex items-center justify-center gap-1 rounded-full px-2 py-1.5 text-[0.8125rem] font-medium sm:gap-1.5 sm:px-3 sm:text-sm whitespace-nowrap text-muted transition-colors peer-checked:bg-surface peer-checked:text-ink peer-checked:shadow-sm peer-focus-visible:outline-2 peer-focus-visible:outline-accent hover:text-ink">
              {t.review.directions[d]}
              <span
                className={cn(
                  "min-w-5 rounded-full px-1 text-xs tabular-nums sm:px-1.5",
                  due[d] > 0 ? "bg-accent-soft text-accent-strong" : "bg-surface-2 text-subtle",
                )}
                aria-label={`(${due[d]})`}
              >
                {due[d]}
              </span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
