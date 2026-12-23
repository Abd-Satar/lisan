import "server-only";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { after } from "next/server";
import { prisma } from "@/lib/prisma";
import { DEFAULT_TIMEZONE, isValidTimezone } from "@/lib/dates";
import { passwordResetEmail, sendEmail } from "@/lib/email";

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    autoSignIn: true,
    resetPasswordTokenExpiresIn: 60 * 60, // 1 hour
    // A password reset signs the account out everywhere else.
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: async ({ user, url }) => {
      // The form's redirectTo (/en/reset-password or /ar/reset-password) is in the link's callbackURL,
      // so the email goes out in the language the learner was using.
      const callback = new URL(url).searchParams.get("callbackURL") ?? "";
      const locale = callback.startsWith("/ar/") ? "ar" : "en";
      // Send after the response, so the reply takes the same time whether or not the email exists.
      after(() => sendEmail({ to: user.email, ...passwordResetEmail(user.name, url, locale) }));
    },
  },
  // Limits apply in production. Counters live in the database so they hold across serverless
  // instances. They are per IP address and stay generous, because students on campus Wi-Fi
  // often share one address. Sign-in and sign-up already have Better Auth's stricter default.
  rateLimit: {
    storage: "database",
    window: 60,
    max: 100,
    customRules: {
      "/request-password-reset": { window: 10 * 60, max: 5 },
      "/reset-password": { window: 10 * 60, max: 10 },
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 30, // 30 days
    updateAge: 60 * 60 * 24, // refresh daily
    cookieCache: { enabled: true, maxAge: 5 * 60 },
  },
  user: {
    additionalFields: {
      dailyGoal: { type: "number", required: false, defaultValue: 3, input: false },
      level: { type: "string", required: false, defaultValue: "BEGINNER", input: false },
      timezone: { type: "string", required: false, defaultValue: "Africa/Cairo", input: true },
    },
  },
  databaseHooks: {
    user: {
      create: {
        // The sign-up form sends the browser's time zone; never store an invalid one.
        before: async (user) => {
          const tz = (user as { timezone?: unknown }).timezone;
          return {
            data: { ...user, timezone: typeof tz === "string" && isValidTimezone(tz) ? tz : DEFAULT_TIMEZONE },
          };
        },
      },
    },
  },
  // nextCookies must stay last so cookies set inside Server Actions reach the browser.
  plugins: [nextCookies()],
});

export type AuthSession = typeof auth.$Infer.Session;
