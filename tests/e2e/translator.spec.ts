import { expect, test, signUp } from "./helpers";

// AI translation is off in tests (see playwright.config.ts): these cover the word bank,
// direction detection and what learners see without AI. The AI path is checked by hand
// against a mock of the API.

test.beforeEach(async ({ page }) => {
  await signUp(page);
});

test("a word is translated from the word bank, and can be saved for review", async ({ page }) => {
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: /Translator/ }).first().click();
  await expect(page).toHaveURL(/\/en\/translate$/);
  await expect(page.getByRole("heading", { name: "Translate anything" })).toBeVisible();

  await page.getByLabel(/Text to translate/).fill("nostalgia");
  await page.getByRole("button", { name: "Translate", exact: true }).click();

  const output = page.getByTestId("translation-output");
  await expect(output).toContainText("From the word bank");
  await expect(output.locator('[lang="ar"]').first()).toHaveText("حنين");
  await expect(output.locator('[lang="ar"]').first()).toHaveAttribute("dir", "rtl");

  const bank = page.getByRole("region", { name: "In the word bank" });
  await expect(bank.locator("article").first()).toContainText("nostalgia");
  await bank.getByRole("button", { name: "Save “nostalgia” to my words" }).click();
  await expect(bank.getByRole("button", { name: "Remove “nostalgia” from my words" })).toBeVisible();
});

test("typing Arabic switches to Arabic → English", async ({ page }) => {
  await page.goto("/translate");
  await expect(page.getByRole("button", { name: "English → Arabic" })).toHaveAttribute("aria-pressed", "true");

  const source = page.getByLabel(/Text to translate/);
  await source.fill("موعد نهائي");
  await expect(page.getByRole("button", { name: "Arabic → English" })).toHaveAttribute("aria-pressed", "true");
  await expect(source).toHaveAttribute("dir", "rtl");
  await source.press("Control+Enter");
  await expect(page.getByTestId("translation-output")).toContainText("deadline");
});

test("without AI set up, texts explain why they can't be translated", async ({ page }) => {
  await page.goto("/translate");
  await page.getByLabel(/Text to translate/).fill("Once upon a time, a fox found a bunch of grapes hanging from a vine.");
  await page.getByRole("button", { name: "Translate", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("isn’t set up on this server");

  // A word that isn't in the bank says so too.
  await page.getByLabel(/Text to translate/).fill("zzyzx");
  await page.getByRole("button", { name: "Translate", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("This isn’t in the word bank yet.");

  // Nothing is kept without AI.
  await expect(page.getByText("Translations you make with AI are kept here")).toBeVisible();
});

test("empty and over-long texts are caught before sending", async ({ page }) => {
  await page.goto("/translate");
  await page.getByRole("button", { name: "Translate", exact: true }).click();
  await expect(page.getByText("Type something to translate first.")).toBeVisible();

  await page.getByLabel(/Text to translate/).fill("a".repeat(4001));
  await expect(page.getByText("That’s longer than 4,000 characters. Translate it in parts.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Translate", exact: true })).toBeDisabled();
});

test("?text= opens the Translator with the text filled in, in Arabic too", async ({ page }) => {
  await page.goto(`/ar/translate?text=${encodeURIComponent("تراث")}`);
  await expect(page.getByRole("heading", { name: "ترجم ما تشاء" })).toBeVisible();
  await expect(page.getByLabel(/النص المراد ترجمته/)).toHaveValue("تراث");
  await expect(page.getByRole("button", { name: "عربي ← إنجليزي" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "ترجم", exact: true }).click();
  await expect(page.getByTestId("translation-output")).toContainText("heritage");
});
