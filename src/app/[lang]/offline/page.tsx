import type { Metadata } from "next";
import { LogoMark } from "@/components/logo";
import { getI18n } from "@/i18n/server";
import { cn } from "@/lib/cn";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.meta.offline };
}

export default async function OfflinePage() {
  const { t, alt, altLocale, href } = await getI18n();
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <LogoMark className="size-14" />
      <h1 className="mt-6 font-display text-3xl font-medium">{t.offline.title}</h1>
      <p
        lang={altLocale}
        dir={altLocale === "ar" ? "rtl" : "ltr"}
        className={cn("mt-1 text-xl text-accent", altLocale === "en" && "font-display italic")}
      >
        {alt.offline.title}
      </p>
      <p className="mt-4 max-w-sm text-muted">{t.offline.body}</p>
      {/* A plain link reloads the page, which is what we want once the connection is back. */}
      <a href={href("/dashboard")} className="btn btn-primary mt-8">
        {t.offline.retry}
      </a>
    </main>
  );
}
