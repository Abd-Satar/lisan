import type { Metadata } from "next";
import { getI18n } from "@/i18n/server";

type AuthPage = "signIn" | "signUp" | "forgot" | "reset";

/** Eyebrow (in both languages), title and intro shared by the sign-in, sign-up and password pages. */
export async function AuthHeading({ page }: { page: AuthPage }) {
  const { t, alt } = await getI18n();
  const copy = t.auth[page];
  return (
    <>
      <p className="eyebrow">
        {copy.eyebrow} · {alt.auth[page].eyebrow}
      </p>
      <h1 className="mt-2 font-display text-4xl font-medium tracking-tight">{copy.title}</h1>
      <p className="mt-2 mb-8 text-muted">{copy.intro}</p>
    </>
  );
}

export async function authMetadata(page: AuthPage): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.auth[page].title };
}
