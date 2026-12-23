// Which side of a vocabulary flashcard the learner sees first.

import type { Direction } from "@/generated/prisma/enums";

export const REVIEW_DIRECTIONS = ["en-ar", "ar-en", "mixed"] as const;
export type ReviewDirection = (typeof REVIEW_DIRECTIONS)[number];

/** Remembers the learner's choice, so the page renders the right cards first. */
export const REVIEW_DIRECTION_COOKIE = "lisan-review-dir";
export const DEFAULT_REVIEW_DIRECTION: ReviewDirection = "en-ar";

export const isReviewDirection = (value: unknown): value is ReviewDirection =>
  REVIEW_DIRECTIONS.includes(value as ReviewDirection);

/** The URL parameter wins, then the remembered choice, then English → Arabic. */
export function resolveReviewDirection(param: unknown, cookie: unknown): ReviewDirection {
  if (isReviewDirection(param)) return param;
  if (isReviewDirection(cookie)) return cookie;
  return DEFAULT_REVIEW_DIRECTION;
}

/** The stored directions a session draws cards from. Mixed draws from both. */
export function directionsFor(direction: ReviewDirection): Direction[] {
  if (direction === "en-ar") return ["EN_AR"];
  if (direction === "ar-en") return ["AR_EN"];
  return ["EN_AR", "AR_EN"];
}

/** Browser only: remembers the choice for a year. */
export function rememberReviewDirection(direction: ReviewDirection) {
  document.cookie = `${REVIEW_DIRECTION_COOKIE}=${direction}; path=/; max-age=31536000; samesite=lax`;
}
