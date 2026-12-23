import type { Metadata } from "next";
import { requireUser } from "@/lib/session";
import { getProfile } from "@/lib/data";
import { Avatar } from "@/components/avatar";
import { LanguageSelect, ThemeSelect } from "@/components/preferences";
import { intlLocale } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { ProfileForm } from "./profile-form";
import { SignOutButton } from "./sign-out-button";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.meta.profile };
}

export default async function ProfilePage() {
  const [user, { t, alt, f, locale }] = await Promise.all([requireUser(), getI18n()]);
  const profile = await getProfile(user.id);
  const since = new Intl.DateTimeFormat(intlLocale(locale), { month: "long", year: "numeric" }).format(profile.createdAt);

  return (
    <div className="mx-auto max-w-2xl">
      <header className="flex animate-rise items-center gap-4">
        <Avatar name={profile.name} className="size-14 text-lg" />
        <div className="min-w-0">
          <h1 className="truncate font-display text-3xl font-medium tracking-tight">{profile.name}</h1>
          <p className="truncate text-sm text-muted">
            <span dir="ltr">{profile.email}</span> · {f(t.profile.since, { date: since })}
          </p>
        </div>
      </header>

      <section aria-labelledby="settings-title" className="card mt-8 p-5 sm:p-7">
        <h2 id="settings-title" className="font-semibold">
          {t.profile.settings}
        </h2>
        <p className="mt-1 text-sm text-muted">{t.profile.settingsHint}</p>
        <ProfileForm
          initial={{ name: profile.name, dailyGoal: profile.dailyGoal, level: profile.level, timezone: profile.timezone }}
          levelAccents={alt.labels.difficulties}
        />
      </section>

      <section aria-labelledby="prefs-title" className="card mt-6 p-5 sm:p-7">
        <h2 id="prefs-title" className="font-semibold">
          {t.prefs.title}
        </h2>
        <p className="mt-1 text-sm text-muted">{t.prefs.description}</p>
        <div className="mt-6 grid max-w-md gap-5">
          <div>
            <p className="label">{t.prefs.theme}</p>
            <ThemeSelect />
          </div>
          <div>
            <p className="label">{t.prefs.language}</p>
            <LanguageSelect />
          </div>
        </div>
      </section>

      <section className="card mt-6 flex flex-wrap items-center justify-between gap-4 p-5 sm:p-7">
        <div>
          <h2 className="font-semibold">{t.profile.signOutTitle}</h2>
          <p className="mt-1 text-sm text-muted">{t.profile.signOutHint}</p>
        </div>
        <SignOutButton />
      </section>
    </div>
  );
}
