import "server-only";
import type { Locale } from "@/i18n/config";
import { en } from "@/i18n/dictionaries/en";
import { ar } from "@/i18n/dictionaries/ar";
import { fmt } from "@/i18n/format";

type Email = { to: string; subject: string; text: string; html: string };

/**
 * Sends an email through Resend's HTTP API when RESEND_API_KEY and EMAIL_FROM are set.
 * Without them, development prints the email to the server console so flows like
 * password reset can still be tested; production logs a warning and sends nothing.
 */
export async function sendEmail(email: Email): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;

  if (!apiKey || !from) {
    if (process.env.NODE_ENV === "production") {
      console.warn(`[email] Not sent ("${email.subject}"): set RESEND_API_KEY and EMAIL_FROM to enable email.`);
    } else {
      console.info(`\n[email] To: ${email.to}\n[email] Subject: ${email.subject}\n${email.text}\n`);
    }
    return;
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [email.to], subject: email.subject, text: email.text, html: email.html }),
  });
  if (!response.ok) {
    console.error(`[email] Resend rejected "${email.subject}": ${response.status} ${await response.text()}`);
  }
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function passwordResetEmail(name: string, url: string, locale: Locale = "en"): Omit<Email, "to"> {
  const t = (locale === "ar" ? ar : en).email;
  const first = name.trim().split(/\s+/)[0] || t.fallbackName;
  const hello = fmt(t.hello, { name: first });
  const dir = locale === "ar" ? "rtl" : "ltr";
  return {
    subject: t.resetSubject,
    text: [hello, "", t.resetIntro, url, "", t.resetFooter, "", "LISAN · لسان"].join("\n"),
    html: `<!doctype html><html lang="${locale}" dir="${dir}"><body style="margin:0;background:#F7F5EF;font-family:Arial,Helvetica,sans-serif;color:#14243A">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:40px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#ffffff;border:1px solid #E4DFD2;border-radius:16px">
<tr><td style="padding:32px">
<p style="margin:0 0 24px;font-size:20px;font-weight:bold;letter-spacing:2px">LISAN <span style="color:#0F7C74;letter-spacing:0">لسان</span></p>
<p style="margin:0 0 16px;font-size:16px">${escapeHtml(hello)}</p>
<p style="margin:0 0 24px;font-size:16px;line-height:1.6">${escapeHtml(t.resetIntroHtml)}</p>
<p style="margin:0 0 24px"><a href="${escapeHtml(url)}" style="display:inline-block;background:#14243A;color:#F7F5EF;text-decoration:none;font-weight:bold;padding:12px 24px;border-radius:999px">${escapeHtml(t.resetButton)}</a></p>
<p style="margin:0;font-size:14px;line-height:1.6;color:#5D6573">${escapeHtml(t.resetFooter)}</p>
</td></tr></table></td></tr></table></body></html>`,
  };
}
