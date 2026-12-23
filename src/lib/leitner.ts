// The Leitner schedule for vocabulary flashcards. Each direction of a word has its own box.

/** Days until the next review for each Leitner box. */
export const INTERVAL_DAYS = [0, 1, 3, 7, 14, 30];
/** A direction counts as mastered from this box up. */
export const MASTERED_BOX = 4;

/**
 * A known card moves up one box and waits for that box's interval.
 * A missed card drops to the first box and comes back in ten minutes.
 */
export function nextReview(box: number, knew: boolean, now: Date): { box: number; dueAt: Date } {
  if (!knew) return { box: 0, dueAt: new Date(now.getTime() + 10 * 60_000) };
  const next = Math.min(box + 1, INTERVAL_DAYS.length - 1);
  return { box: next, dueAt: new Date(now.getTime() + INTERVAL_DAYS[next] * 86_400_000) };
}

/**
 * Reorders cards so the two directions of one word are not shown back to back,
 * which would give the answer away. Keeps the original order otherwise.
 */
export function separateSameWord<T extends { id: string }>(cards: T[]): T[] {
  const out = [...cards];
  for (let i = 1; i < out.length; i++) {
    if (out[i].id !== out[i - 1].id) continue;
    // Move the next card of another word in between.
    const j = out.findIndex((c, k) => k > i && c.id !== out[i].id);
    if (j === -1) break;
    out.splice(i, 0, ...out.splice(j, 1));
  }
  return out;
}
