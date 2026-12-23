import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Newsreader, Noto_Naskh_Arabic } from "next/font/google";
import { ServiceWorker } from "@/components/service-worker";
import { I18nProvider } from "@/i18n/client";
import { LOCALES } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { THEME_SCRIPT } from "@/lib/theme";
import "../globals.css";

// IBM Plex Sans Arabic carries both scripts for the interface, so Arabic and Latin labels share one voice.
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
});

// Newsreader for English headlines and reading text.
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

// Noto Naskh Arabic for Arabic reading text and Arabic headlines.
const notoNaskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-naskh",
  display: "swap",
});

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getI18n();
  return {
    title: { default: t.meta.title, template: `%s · ${locale === "ar" ? "لسان" : "LISAN"}` },
    description: t.meta.description,
    applicationName: "LISAN",
    appleWebApp: { capable: true, title: "LISAN", statusBarStyle: "default" },
    formatDetection: { telephone: false },
    alternates: { languages: { en: "/en", ar: "/ar" } },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#14243A" },
    { media: "(prefers-color-scheme: dark)", color: "#0C1420" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale, dir, t } = await getI18n();
  return (
    // The theme script sets data-theme before React hydrates, hence suppressHydrationWarning.
    <html
      lang={locale}
      dir={dir}
      data-theme="light"
      suppressHydrationWarning
      className={`${plexArabic.variable} ${newsreader.variable} ${notoNaskh.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-dvh">
        <I18nProvider locale={locale} dictionary={t}>
          {children}
        </I18nProvider>
        <ServiceWorker />
      </body>
    </html>
  );
}
