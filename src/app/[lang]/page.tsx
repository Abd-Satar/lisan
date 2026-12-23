import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/logo";
import { LanguageSwitch, ThemeToggle } from "@/components/preferences";
import { getI18n } from "@/i18n/server";
import { FieldExplorer } from "@/components/field-explorer";
import { SpecimenCard } from "@/components/specimen-card";
import { getFieldWordSamples } from "@/lib/data";
import { cn } from "@/lib/cn";


export default async function LandingPage() {
  const [{ t, alt, altLocale, href, alignStart }, fieldWords] = await Promise.all([getI18n(), getFieldWordSamples()]);
  const accentDir = altLocale === "ar" ? "rtl" : "ltr";

  return (
    <div className="min-h-dvh overflow-x-hidden">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-5 py-5 sm:px-8">
        <Logo />
        <nav className="flex items-center gap-1 sm:gap-2">
          <LanguageSwitch />
          <ThemeToggle />
          <Link href={href("/sign-in")} className="btn btn-ghost px-4">
            {t.landing.signIn}
          </Link>
          <Link href={href("/sign-up")} className="btn btn-primary hidden sm:inline-flex">
            {t.landing.start}
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-10 pb-20 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:pt-20 lg:pb-28">
        <div className="animate-rise">
          <p className="eyebrow">{t.landing.eyebrow}</p>
          <h1 className="mt-4 font-display text-[2.9rem] leading-[1.02] font-medium tracking-tight sm:text-7xl">
            {t.landing.titleLine1}
            <br />
            <span className="text-accent ltr:italic">{t.landing.titleLine2}</span>
          </h1>
          <p
            lang={altLocale}
            dir={accentDir}
            className={cn("mt-5 text-2xl text-ink/75", alignStart, altLocale === "en" && "font-display italic")}
          >
            {alt.common.tagline}
          </p>
          <p className="mt-6 max-w-lg text-lg text-muted">{t.landing.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={href("/sign-up")} className="btn btn-primary min-h-12 px-7 text-base">
              {t.landing.start} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />
            </Link>
            <Link href={href("/sign-in")} className="btn btn-secondary min-h-12 px-7 text-base">
              {t.landing.haveAccount}
            </Link>
          </div>
        </div>

        {/* Specimen: what a Lab review looks like */}
        <figure className="relative animate-rise [animation-delay:120ms]">
          <div aria-hidden className="absolute -inset-4 -z-10 rotate-2 rounded-[2rem] bg-sunken rtl:-rotate-2" />
          <SpecimenCard />
          <figcaption className="mt-6 text-center text-sm text-muted">{t.landing.specimenCaption}</figcaption>
        </figure>
      </section>

      {/* Features */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-3 md:gap-8">
          {t.landing.features.map((f, i) => (
            <article key={f.title}>
              <p className="font-display text-sm text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-3 font-display text-2xl font-medium">{f.title}</h2>
              <p lang={altLocale} dir={accentDir} className={cn("text-lg text-subtle", alignStart)}>
                {alt.landing.features[i].title}
              </p>
              <p className="mt-3 text-muted">{f.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Subjects */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <p className="eyebrow">{t.landing.subjectsEyebrow}</p>
        <h2 className="mt-3 max-w-2xl font-display text-4xl font-medium tracking-tight">{t.landing.subjectsTitle}</h2>
        <FieldExplorer accents={alt.labels.subjects} words={fieldWords} />
      </section>

      {/* CTA */}
      <section className="px-5 pb-20 sm:px-8">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-panel px-6 py-14 text-center text-cream-100 sm:px-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 font-naskh text-[18rem] leading-none text-white/[0.04] select-none"
          >
            ترجمة
          </div>
          <h2 className="relative font-display text-4xl font-medium tracking-tight sm:text-5xl">{t.landing.ctaTitle}</h2>
          <p className="relative mx-auto mt-4 max-w-md text-navy-300">{t.landing.ctaBody}</p>
          <Link href={href("/sign-up")} className="btn btn-on-dark relative mt-8 min-h-12 px-8 text-base">
            {t.landing.start} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />
          </Link>
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:px-8">
          <Logo />
          <p>{t.common.tagline}</p>
        </div>
      </footer>
    </div>
  );
}
