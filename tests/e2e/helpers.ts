import "dotenv/config";
import { test as base, expect, type Page } from "@playwright/test";
import { Client } from "pg";

export const PASSWORD = "translate123";

/**
 * Each test gets its own client IP (sent as X-Forwarded-For, which Better Auth reads), so the
 * production rate limiter treats tests like separate students instead of one very busy one.
 */
export const test = base.extend<{ clientIp: string }>({
  clientIp: async ({}, provide) => {
    const n = () => Math.floor(Math.random() * 250) + 1;
    await provide(`10.${n()}.${n()}.${n()}`);
  },
  page: async ({ page, clientIp }, provide) => {
    await page.setExtraHTTPHeaders({ "x-forwarded-for": clientIp });
    await provide(page);
  },
});

export { expect };

export function uniqueEmail(prefix = "student") {
  return `${prefix}.${Date.now()}.${Math.floor(Math.random() * 1e6)}@example.com`;
}

/** Creates a new account through the sign-up form and waits for the dashboard. */
export async function signUp(page: Page, name = "Mariam Hassan") {
  const email = uniqueEmail();
  await page.goto("/sign-up");
  await page.getByLabel("Your name").fill(name);
  await page.getByLabel("Email").fill(email);
  await page.locator("#password").fill(PASSWORD);
  await page.getByRole("button", { name: "Create account" }).click();
  await page.waitForURL("**/dashboard");
  await expect(page.getByText("Daily challenge")).toBeVisible();
  return { email, name };
}

export async function signIn(page: Page, email: string, password = PASSWORD) {
  await page.goto("/sign-in");
  await page.getByLabel("Email").fill(email);
  await page.locator("#password").fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
}

/** Runs a query against the app's database (the same DATABASE_URL the server uses). */
export async function query<T = Record<string, unknown>>(sql: string, params: unknown[] = []): Promise<T[]> {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  try {
    return (await client.query(sql, params)).rows as T[];
  } finally {
    await client.end();
  }
}

/** Reads the newest password-reset token for an email, standing in for the student's inbox. */
export async function latestResetToken(email: string): Promise<string> {
  const rows = await query<{ identifier: string }>(
    `select v.identifier from verification v join "user" u on u.id = v.value
     where u.email = $1 and v.identifier like 'reset-password:%' order by v."createdAt" desc limit 1`,
    [email],
  );
  if (!rows[0]) throw new Error(`No reset token for ${email}`);
  return rows[0].identifier.slice("reset-password:".length);
}
