"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CircleCheck, Eye, EyeOff } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { authClient } from "@/lib/auth-client";

export function ResetPasswordForm() {
  const { t, href, locale } = useI18n();
  const params = useSearchParams();
  const token = params.get("token");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [show, setShow] = useState(false);

  // Better Auth redirects here with ?error=INVALID_TOKEN when the link is expired or already used.
  if (!token || params.get("error")) {
    return (
      <div role="alert" className="rounded-2xl border border-line bg-surface p-5">
        <p className="font-semibold">{t.auth.expiredTitle}</p>
        <p className="mt-1 text-sm text-muted">{t.auth.expiredBody}</p>
        <Link href={href("/forgot-password")} className="btn btn-primary mt-5">
          {t.auth.newLink}
        </Link>
      </div>
    );
  }

  if (done) {
    return (
      <div role="status" className="animate-rise rounded-2xl border border-accent-muted bg-accent-soft p-5">
        <CircleCheck className="size-6 text-accent" aria-hidden />
        <p className="mt-3 font-semibold">{t.auth.changedTitle}</p>
        <p className="mt-1 text-sm text-muted">{t.auth.changedBody}</p>
        <Link href={href("/sign-in")} className="btn btn-primary mt-5">
          {t.auth.signInLink}
        </Link>
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = new FormData(e.currentTarget);
    const password = String(form.get("password") ?? "");
    if (password !== String(form.get("confirm") ?? "")) {
      setError(t.auth.mismatch);
      return;
    }
    setPending(true);
    const { error } = await authClient.resetPassword({ newPassword: password, token: token! });
    setPending(false);
    if (error) {
      setError(
        error.code === "INVALID_TOKEN"
          ? t.auth.invalidToken
          : error.status === 429
            ? t.auth.forgotTooMany
            : (locale === "en" && error.message) || t.common.tryAgain,
      );
      return;
    }
    setDone(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="password" className="label">
          {t.auth.newPassword}
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={show ? "text" : "password"}
            required
            minLength={8}
            autoComplete="new-password"
            className="input pr-12"
            dir="ltr"
            aria-describedby="password-hint"
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? t.auth.hidePassword : t.auth.showPassword}
            className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-muted hover:text-ink"
          >
            {show ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
          </button>
        </div>
        <p id="password-hint" className="mt-1.5 text-xs text-muted">
          {t.auth.passwordHint}
        </p>
      </div>
      <div>
        <label htmlFor="confirm" className="label">
          {t.auth.confirmPassword}
        </label>
        <input
          id="confirm"
          name="confirm"
          type={show ? "text" : "password"}
          required
          minLength={8}
          autoComplete="new-password"
          className="input"
          dir="ltr"
        />
      </div>
      {error && (
        <p role="alert" className="rounded-xl bg-danger-soft px-4 py-3 text-sm text-danger">
          {error}
        </p>
      )}
      <button type="submit" className="btn btn-primary w-full" disabled={pending}>
        {pending ? t.auth.saving : t.auth.change}
      </button>
    </form>
  );
}
