import { Suspense } from "react";
import Link from "next/link";
import { BottomNav, MobileHeader, Sidebar } from "@/components/app-nav";
import { Avatar } from "@/components/avatar";
import { LanguageSwitch, ThemeToggle } from "@/components/preferences";
import { getI18n } from "@/i18n/server";
import { getSession } from "@/lib/session";

async function SidebarUser() {
  const [session, { href }] = await Promise.all([getSession(), getI18n()]);
  if (!session) return null;
  return (
    <Link href={href("/profile")} className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-sunken">
      <Avatar name={session.user.name} />
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold">{session.user.name}</span>
        <span className="block truncate text-xs text-muted" dir="ltr">
          {session.user.email}
        </span>
      </span>
    </Link>
  );
}

async function HeaderAvatar() {
  const [session, { t, href }] = await Promise.all([getSession(), getI18n()]);
  if (!session) return null;
  return (
    <Link href={href("/profile")} aria-label={t.nav.yourProfile}>
      <Avatar name={session.user.name} />
    </Link>
  );
}

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { t, alt } = await getI18n();
  return (
    <div className="min-h-dvh lg:ps-64">
      <Sidebar
        accents={{
          home: alt.nav.home,
          lab: alt.nav.labShort,
          translator: alt.nav.translator,
          vocabulary: alt.nav.vocabulary,
          profile: alt.nav.profile,
        }}
        footer={
          <div className="space-y-2">
            <div className="flex items-center gap-1 px-1">
              <ThemeToggle />
              <LanguageSwitch />
            </div>
            <Suspense fallback={<div className="h-14" />}>
              <SidebarUser />
            </Suspense>
          </div>
        }
      />
      <MobileHeader
        trailing={
          <div className="flex items-center gap-1">
            <LanguageSwitch />
            <ThemeToggle />
            <Suspense fallback={<div className="size-9" />}>
              <HeaderAvatar />
            </Suspense>
          </div>
        }
      />
      <main className="mx-auto w-full max-w-6xl px-4 pt-6 pb-32 sm:px-6 lg:px-10 lg:pt-10 lg:pb-16">
        <Suspense fallback={<PageSkeleton label={t.common.loading} />}>{children}</Suspense>
      </main>
      <BottomNav />
    </div>
  );
}

function PageSkeleton({ label }: { label: string }) {
  return (
    <div className="animate-fade space-y-6" aria-busy="true" aria-label={label}>
      <div className="h-4 w-28 rounded-full bg-sunken" />
      <div className="h-10 w-72 max-w-full rounded-xl bg-sunken" />
      <div className="grid gap-4 md:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-36 rounded-[var(--radius-card)] bg-sunken/70" />
        ))}
      </div>
      <div className="h-64 rounded-[var(--radius-card)] bg-sunken/70" />
    </div>
  );
}
