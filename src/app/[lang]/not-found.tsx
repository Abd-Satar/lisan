import Link from "next/link";
import { LogoMark } from "@/components/logo";
import { getI18n } from "@/i18n/server";

export default async function NotFound() {
  const { t, href } = await getI18n();
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <LogoMark className="size-14" />
      <h1 className="mt-6 font-display text-3xl font-medium">{t.notFound.title}</h1>
      <p className="mt-3 max-w-sm text-muted">{t.notFound.body}</p>
      <Link href={href("/dashboard")} className="btn btn-primary mt-8">
        {t.notFound.home}
      </Link>
    </main>
  );
}
