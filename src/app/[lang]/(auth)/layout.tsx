import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { Logo } from "@/components/logo";
import { LanguageSwitch, ThemeToggle } from "@/components/preferences";
import { getI18n } from "@/i18n/server";
import { getSession } from "@/lib/session";
import { cn } from "@/lib/cn";

/** Sends visitors who are already signed in straight to their dashboard. */
async function RedirectIfSignedIn() {
  const [session, { href }] = await Promise.all([getSession(), getI18n()]);
  if (session) redirect(href("/dashboard"));
  return null;
}

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  const { t, alt, altLocale, href, locale } = await getI18n();
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1.05fr_1fr]">
      <Suspense fallback={null}>
        <RedirectIfSignedIn />
      </Suspense>

      <aside className="relative hidden overflow-hidden bg-panel p-12 text-cream-100 lg:flex lg:flex-col">
        <Link href={href("/")} aria-label={t.common.home}>
          <Logo tone="light" />
        </Link>
        <div
          aria-hidden
          className="pointer-events-none absolute -end-10 bottom-10 font-naskh text-[22rem] leading-none text-white/[0.035] select-none"
        >
          لسان
        </div>
        <figure className="relative my-auto max-w-lg">
          <blockquote>
            <p className={cn("font-display text-[2.1rem] leading-[1.25]", locale === "en" ? "font-light" : "font-normal")}>
              {t.auth.quote}
            </p>
            <p
              lang={altLocale}
              dir={altLocale === "ar" ? "rtl" : "ltr"}
              className={cn("mt-6 text-xl text-teal-200", altLocale === "en" && "font-display italic")}
            >
              {alt.auth.quote}
            </p>
          </blockquote>
          <figcaption className="mt-6 text-sm text-navy-300">{t.auth.quoteAuthor}</figcaption>
        </figure>
        <p className="relative text-sm text-navy-300">{t.common.tagline}</p>
      </aside>

      <main className="flex flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between gap-2">
          <Link href={href("/")} className="lg:invisible" aria-label={t.common.home}>
            <Logo />
          </Link>
          <div className="flex items-center gap-1">
            <LanguageSwitch />
            <ThemeToggle />
          </div>
        </div>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">{children}</div>
      </main>
    </div>
  );
}
