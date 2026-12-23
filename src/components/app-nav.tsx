"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRightLeft, BookOpenText, House, Languages, UserRound } from "lucide-react";
import { Logo } from "@/components/logo";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";

type NavKey = "home" | "lab" | "translator" | "vocabulary" | "profile";
/** Each item's name in the other language, shown beside it in the sidebar. */
export type NavAccents = Record<NavKey, string>;

const NAV = [
  { key: "home", path: "/dashboard", icon: House },
  { key: "lab", path: "/lab", icon: Languages },
  { key: "translator", path: "/translate", icon: ArrowRightLeft },
  { key: "vocabulary", path: "/vocabulary", icon: BookOpenText },
  { key: "profile", path: "/profile", icon: UserRound },
] as const;

function useNavItems() {
  const { t, href } = useI18n();
  const labels: Record<NavKey, { label: string; short: string }> = {
    home: { label: t.nav.home, short: t.nav.home },
    lab: { label: t.nav.lab, short: t.nav.labShort },
    translator: { label: t.nav.translator, short: t.nav.translatorShort },
    vocabulary: { label: t.nav.vocabulary, short: t.nav.vocabularyShort },
    profile: { label: t.nav.profile, short: t.nav.profile },
  };
  return NAV.map((item) => ({ ...item, href: href(item.path), ...labels[item.key] }));
}

type IsActive = (href: string) => boolean;
const nothingActive: IsActive = () => false;

function useActive(): IsActive {
  const pathname = usePathname();
  return (href) => pathname === href || pathname.startsWith(`${href}/`);
}

// The links prerender into the static shell; which one is active streams in,
// because the URL of a dynamic route is only known at request time.

/** Desktop sidebar. It sits on the start edge: left in English, right in Arabic. */
export function Sidebar({ accents, footer }: { accents: NavAccents; footer?: React.ReactNode }) {
  const { href, altLang } = useAltLang();
  return (
    <aside className="fixed inset-y-0 start-0 z-30 hidden w-64 flex-col border-e border-line bg-surface-2 px-4 py-6 lg:flex">
      <Link href={href("/dashboard")} className="px-3">
        <Logo />
      </Link>
      <Suspense fallback={<SidebarLinks isActive={nothingActive} accents={accents} altLang={altLang} />}>
        <LiveSidebarLinks accents={accents} altLang={altLang} />
      </Suspense>
      <div className="mt-auto">{footer}</div>
    </aside>
  );
}

function useAltLang() {
  const { href, locale } = useI18n();
  return { href, altLang: locale === "ar" ? "en" : "ar" };
}

function LiveSidebarLinks(props: { accents: NavAccents; altLang: string }) {
  return <SidebarLinks isActive={useActive()} {...props} />;
}

function SidebarLinks({ isActive, accents, altLang }: { isActive: IsActive; accents: NavAccents; altLang: string }) {
  const { t } = useI18n();
  const items = useNavItems();
  return (
    <nav aria-label={t.nav.main} className="mt-10 flex flex-col gap-1">
      {items.map(({ key, href, label, icon: Icon }) => {
        const active = isActive(href);
        return (
          <Link
            key={key}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.95rem] font-medium transition-colors",
              active ? "bg-strong text-on-strong" : "text-muted hover:bg-sunken hover:text-ink",
            )}
          >
            <Icon className="size-[1.15rem]" strokeWidth={active ? 2.2 : 1.8} aria-hidden />
            <span className="flex-1">{label}</span>
            <span
              lang={altLang}
              className={cn(
                "text-xs leading-none",
                active ? "text-on-strong-accent" : "text-subtle group-hover:text-muted",
              )}
            >
              {accents[key]}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

/** Mobile top bar. */
export function MobileHeader({ trailing }: { trailing?: React.ReactNode }) {
  const { t, href } = useI18n();
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-line/70 bg-canvas/90 px-4 py-3 backdrop-blur-md lg:hidden">
      <Link href={href("/dashboard")} aria-label={t.common.home}>
        <Logo />
      </Link>
      {trailing}
    </header>
  );
}

/** Mobile bottom tab bar. */
export function BottomNav() {
  return (
    <Suspense fallback={<BottomNavBar isActive={nothingActive} />}>
      <LiveBottomNav />
    </Suspense>
  );
}

function LiveBottomNav() {
  return <BottomNavBar isActive={useActive()} />;
}

function BottomNavBar({ isActive }: { isActive: IsActive }) {
  const { t } = useI18n();
  const items = useNavItems();
  return (
    <nav aria-label={t.nav.main} className="pb-safe fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 backdrop-blur-md lg:hidden">
      <ul className="mx-auto grid max-w-md grid-cols-5">
        {items.map(({ key, href, short, icon: Icon }) => {
          const active = isActive(href);
          return (
            <li key={key}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex flex-col items-center gap-1 pt-2.5 pb-1.5 text-center text-[0.7rem] leading-tight font-medium transition-colors",
                  active ? "text-ink" : "text-subtle",
                )}
              >
                <span
                  className={cn(
                    "flex h-7 w-12 items-center justify-center rounded-full transition-colors",
                    active && "bg-accent-muted",
                  )}
                >
                  <Icon className="size-5" strokeWidth={active ? 2.2 : 1.8} aria-hidden />
                </span>
                {short}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
