import { defineConfig, devices } from "@playwright/test";

const port = Number(process.env.E2E_PORT ?? 3100);
const baseURL = `http://localhost:${port}`;
const CI = Boolean(process.env.CI);

/**
 * End-to-end tests run against a production build with a real database (DATABASE_URL).
 * Browsers: `npx playwright install chromium`, or set PLAYWRIGHT_CHANNEL=chrome or msedge
 * to use an installed browser instead.
 */
export default defineConfig({
  testDir: "tests/e2e",
  // The local `prisma dev` database takes one connection at a time, so run tests one by one.
  workers: 1,
  retries: CI ? 1 : 0,
  reporter: CI ? "github" : "list",
  timeout: 60_000,
  use: {
    baseURL,
    channel: process.env.PLAYWRIGHT_CHANNEL || undefined,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] }, testIgnore: /mobile\.spec/ },
    { name: "mobile", use: { ...devices["Pixel 7"] }, testMatch: /mobile\.spec/ },
  ],
  webServer: {
    command: `npm run build && npm run start -- --port ${port}`,
    url: `${baseURL}/offline`,
    reuseExistingServer: !CI,
    timeout: 300_000,
    // AI grading and translation stay off so tests are repeatable and never call the paid API.
    env: { BETTER_AUTH_URL: baseURL, LISAN_AI: "off" },
  },
});
