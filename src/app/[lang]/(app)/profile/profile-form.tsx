"use client";

import { useActionState, useMemo } from "react";
import { Check } from "lucide-react";
import { updateProfile, type ProfileState } from "@/app/actions/profile";
import type { Difficulty } from "@/generated/prisma/enums";
import { useI18n } from "@/i18n/client";
import { DIFFICULTIES } from "@/lib/labels";
import { cn } from "@/lib/cn";

const GOALS = [1, 3, 5, 10];

const TIMEZONES = [
  "Africa/Cairo",
  "Africa/Casablanca",
  "Africa/Algiers",
  "Africa/Tunis",
  "Africa/Tripoli",
  "Africa/Khartoum",
  "Asia/Riyadh",
  "Asia/Dubai",
  "Asia/Kuwait",
  "Asia/Qatar",
  "Asia/Bahrain",
  "Asia/Muscat",
  "Asia/Baghdad",
  "Asia/Amman",
  "Asia/Beirut",
  "Asia/Damascus",
  "Asia/Jerusalem",
  "Asia/Aden",
  "Europe/Istanbul",
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "America/New_York",
  "America/Chicago",
  "America/Los_Angeles",
  "America/Toronto",
  "Asia/Kuala_Lumpur",
  "Australia/Sydney",
  "UTC",
];

type Initial = { name: string; dailyGoal: number; level: string; timezone: string };

export function ProfileForm({ initial, levelAccents }: { initial: Initial; levelAccents: Record<Difficulty, string> }) {
  const { t, p, locale } = useI18n();
  const accentLang = locale === "ar" ? "en" : "ar";
  const [state, action, pending] = useActionState<ProfileState, FormData>(updateProfile, {});
  // A fixed list keeps server and browser rendering identical (Intl's full list differs between runtimes).
  const zones = useMemo(
    () => (TIMEZONES.includes(initial.timezone) ? TIMEZONES : [initial.timezone, ...TIMEZONES]),
    [initial.timezone],
  );

  return (
    <form action={action} className="mt-6 space-y-6">
      <div>
        <label htmlFor="name" className="label">
          {t.profile.name}
        </label>
        <input id="name" name="name" defaultValue={initial.name} required maxLength={80} className="input" autoComplete="name" />
      </div>

      <fieldset>
        <legend className="label">{t.profile.dailyGoal}</legend>
        <div className="grid grid-cols-4 gap-2">
          {GOALS.map((g) => (
            <label key={g} className="cursor-pointer">
              <input type="radio" name="dailyGoal" value={g} defaultChecked={initial.dailyGoal === g} className="peer sr-only" />
              <span className="flex flex-col items-center rounded-xl border border-line py-3 transition-colors peer-checked:border-strong peer-checked:bg-strong peer-checked:text-on-strong peer-focus-visible:ring-4 peer-focus-visible:ring-accent-muted hover:border-line-strong">
                <span className="font-display text-2xl leading-none font-semibold">{g}</span>
                <span className="mt-1 text-[0.7rem] opacity-75">{p(t.profile.goalUnit, g)}</span>
              </span>
            </label>
          ))}
        </div>
        {!GOALS.includes(initial.dailyGoal) && (
          <input type="hidden" name="dailyGoal" value={initial.dailyGoal} />
        )}
      </fieldset>

      <fieldset>
        <legend className="label">{t.profile.level}</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {DIFFICULTIES.map((d) => (
            <label key={d.value} className="cursor-pointer">
              <input type="radio" name="level" value={d.value} defaultChecked={initial.level === d.value} className="peer sr-only" />
              <span className="flex items-center justify-between rounded-xl border border-line px-4 py-3 transition-colors peer-checked:border-strong peer-checked:bg-strong peer-checked:text-on-strong peer-focus-visible:ring-4 peer-focus-visible:ring-accent-muted hover:border-line-strong">
                <span className="font-medium">{t.labels.difficulties[d.value]}</span>
                <span lang={accentLang} className="text-sm opacity-75">
                  {levelAccents[d.value]}
                </span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="timezone" className="label">
          {t.profile.timezone}
        </label>
        <select id="timezone" name="timezone" defaultValue={initial.timezone} className="input appearance-auto" dir="ltr">
          {zones.map((z) => (
            <option key={z} value={z}>
              {z.replaceAll("_", " ")}
            </option>
          ))}
        </select>
        <p className="mt-1.5 text-xs text-muted">{t.profile.timezoneHint}</p>
      </div>

      <div className="flex items-center gap-4">
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? t.profile.saving : t.profile.save}
        </button>
        <p aria-live="polite" className={cn("text-sm", state.error ? "text-danger" : "text-accent")}>
          {state.error
            ? t.profile.errors[state.error]
            : state.ok && (
                <span className="inline-flex items-center gap-1">
                  <Check className="size-4" aria-hidden /> {t.profile.saved}
                </span>
              )}
        </p>
      </div>
    </form>
  );
}
