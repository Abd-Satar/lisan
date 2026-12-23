"use client";

import { useState } from "react";
import Link from "next/link";
import { MailCheck } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { authClient } from "@/lib/auth-client";

export function ForgotPasswordForm() {
  const { t, href, locale } = useI18n();
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);
    const email = String(new FormData(e.currentTarget).get("email") ?? "").trim();
    // The locale in redirectTo also picks the language of the email (see src/lib/auth.ts).
    const { error } = await authClient.requestPasswordReset({ email, redirectTo: href("/reset-password") });
    setPending(false);
    if (error) {
      setError(
        error.status === 429 ? t.auth.forgotTooMany : (locale === "en" && error.message) || t.common.tryAgain,
      );
      return;
    }
    setSentTo(email);
  }

  if (sentTo) {
    // The same message whether or not the account exists, so the form can't be used to find accounts.
    return (
      <div role="status" className="animate-rise rounded-2xl border border-accent-muted bg-accent-soft p-5">
        <MailCheck className="size-6 text-accent" aria-hidden />
        <p className="mt-3 font-semibold">{t.auth.checkEmail}</p>
        <p className="mt-1 text-sm text-muted">
          {t.auth.sentBefore}{" "}
          <bdi dir="ltr" className="font-medium text-ink">
            {sentTo}
          </bdi>
          {t.auth.sentAfter}
        </p>
        <Link href={href("/sign-in")} className="btn btn-secondary mt-5">
          {t.auth.backToSignIn}
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="email" className="label">
          {t.auth.email}
        </label>
        <input id="email" name="email" type="email" required autoComplete="email" inputMode="email" className="input" dir="ltr" />
      </div>
      {error && (
        <p role="alert" className="rounded-xl bg-danger-soft px-4 py-3 text-sm text-danger">
          {error}
        </p>
      )}
      <button type="submit" className="btn btn-primary w-full" disabled={pending}>
        {pending ? t.auth.sending : t.auth.sendLink}
      </button>
      <p className="pt-2 text-center text-sm text-muted">
        {t.auth.remembered}{" "}
        <Link href={href("/sign-in")} className="font-semibold text-accent underline-offset-4 hover:underline">
          {t.auth.signInLink}
        </Link>
      </p>
    </form>
  );
}
