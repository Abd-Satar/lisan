"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { authClient } from "@/lib/auth-client";

/** Only allow redirects to paths inside the app. */
function safeNext(value: string | null, fallback: string) {
  return value && value.startsWith("/") && !value.startsWith("//") ? value : fallback;
}

export function AuthForm({ mode }: { mode: "sign-in" | "sign-up" }) {
  const { t, href, locale } = useI18n();
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"), href("/dashboard"));
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const isSignUp = mode === "sign-up";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");

    const { error } = isSignUp
      ? await authClient.signUp.email({
          name: String(form.get("name") ?? "").trim(),
          email,
          password,
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        })
      : await authClient.signIn.email({ email, password });

    if (error) {
      setPending(false);
      setError(
        error.status === 401 || error.code === "INVALID_EMAIL_OR_PASSWORD"
          ? t.auth.invalid
          : error.code === "USER_ALREADY_EXISTS" || error.code === "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL"
            ? t.auth.exists
            : error.status === 429
              ? t.auth.tooMany
              : // Better Auth's own messages are English, so the Arabic interface shows its own.
                ((locale === "en" && error.message) || t.common.tryAgain),
      );
      return;
    }
    router.replace(next);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate={false}>
      {isSignUp && (
        <div>
          <label htmlFor="name" className="label">
            {t.auth.name}
          </label>
          <input id="name" name="name" required maxLength={80} autoComplete="name" className="input" />
        </div>
      )}
      <div>
        <label htmlFor="email" className="label">
          {t.auth.email}
        </label>
        <input id="email" name="email" type="email" required autoComplete="email" inputMode="email" className="input" dir="ltr" />
      </div>
      <div>
        <div className="flex items-baseline justify-between">
          <label htmlFor="password" className="label">
            {t.auth.password}
          </label>
          {!isSignUp && (
            <Link href={href("/forgot-password")} className="text-sm font-medium text-accent underline-offset-4 hover:underline">
              {t.auth.forgotLink}
            </Link>
          )}
        </div>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            required
            minLength={8}
            autoComplete={isSignUp ? "new-password" : "current-password"}
            className="input pr-12"
            dir="ltr"
            aria-describedby={isSignUp ? "password-hint" : undefined}
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? t.auth.hidePassword : t.auth.showPassword}
            className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-muted hover:text-ink"
          >
            {showPassword ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
          </button>
        </div>
        {isSignUp && (
          <p id="password-hint" className="mt-1.5 text-xs text-muted">
            {t.auth.passwordHint}
          </p>
        )}
      </div>

      {error && (
        <p role="alert" className="rounded-xl bg-danger-soft px-4 py-3 text-sm text-danger">
          {error}
        </p>
      )}

      <button type="submit" className="btn btn-primary w-full" disabled={pending}>
        {pending ? (isSignUp ? t.auth.creating : t.auth.signingIn) : isSignUp ? t.auth.create : t.auth.submitSignIn}
      </button>

      <p className="pt-2 text-center text-sm text-muted">
        {isSignUp ? t.auth.haveAccount : t.auth.newHere}{" "}
        <Link
          href={href(isSignUp ? "/sign-in" : "/sign-up")}
          className="font-semibold text-accent underline-offset-4 hover:underline"
        >
          {isSignUp ? t.auth.signInLink : t.auth.createLink}
        </Link>
      </p>
    </form>
  );
}
