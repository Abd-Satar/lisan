// Calendar-day helpers. Streaks and daily goals follow the learner's own time zone,
// so a session at 11pm in Cairo counts towards that day, not the next UTC day.

export const DEFAULT_TIMEZONE = "Africa/Cairo";

export function isValidTimezone(tz: string): boolean {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

/** Returns YYYY-MM-DD for the given instant in the given time zone. */
export function dayKey(date: Date, timeZone: string = DEFAULT_TIMEZONE): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

/** Shifts a YYYY-MM-DD key by whole days. */
export function addDays(key: string, days: number): string {
  const [y, m, d] = key.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d + days));
  return date.toISOString().slice(0, 10);
}

/** The keys of the last `n` days ending today, oldest first. */
export function lastNDays(n: number, timeZone: string, now = new Date()): string[] {
  const today = dayKey(now, timeZone);
  return Array.from({ length: n }, (_, i) => addDays(today, i - (n - 1)));
}

/**
 * Consecutive active days ending today. If the learner has not practised yet today,
 * the streak still counts up to yesterday, because the day is not over.
 */
export function computeStreak(activeDays: Set<string>, timeZone: string, now = new Date()): number {
  let cursor = dayKey(now, timeZone);
  if (!activeDays.has(cursor)) cursor = addDays(cursor, -1);
  let streak = 0;
  while (activeDays.has(cursor)) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

/** The hour (0–23) in the given time zone. */
export function localHour(timeZone: string, now = new Date()): number {
  return Number(new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", hourCycle: "h23" }).format(now));
}

/** A short weekday name for a YYYY-MM-DD key, e.g. "Mon" or "الاثنين". `locale` is a BCP 47 tag. */
export function weekdayShort(key: string, locale = "en-GB"): string {
  const [y, m, d] = key.split("-").map(Number);
  return new Intl.DateTimeFormat(locale, { weekday: "short", timeZone: "UTC" }).format(new Date(Date.UTC(y, m - 1, d)));
}

/** "5 minutes ago", "yesterday", or a short date after a week. `locale` is a BCP 47 tag. */
export function relativeTime(date: Date, now = new Date(), locale = "en-GB"): string {
  const seconds = Math.round((date.getTime() - now.getTime()) / 1000);
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  const abs = Math.abs(seconds);
  if (abs < 60) return rtf.format(0, "second");
  if (abs < 3600) return rtf.format(Math.round(seconds / 60), "minute");
  if (abs < 86400) return rtf.format(Math.round(seconds / 3600), "hour");
  if (abs < 86400 * 7) return rtf.format(Math.round(seconds / 86400), "day");
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "short" }).format(date);
}
