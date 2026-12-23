import { expect, test, signUp } from "./helpers";

test.describe("an Arabic-speaking browser", () => {
  test.use({ locale: "ar-EG" });

  test("gets the Arabic interface, right to left", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/ar$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("تعلَّم الترجمة.");
  });

  test("can sign up and practise in Arabic", async ({ page }) => {
    await page.goto("/ar/sign-up");
    await page.getByLabel("اسمك").fill("سارة أحمد");
    await page.getByLabel("البريد الإلكتروني").fill(`arabic.${Date.now()}.${Math.random()}@example.com`);
    await page.locator("#password").fill("translate123");
    await page.getByRole("button", { name: "إنشاء الحساب" }).click();
    await expect(page).toHaveURL(/\/ar\/dashboard$/);
    await expect(page.getByText("تحدي اليوم")).toBeVisible();

    await page.goto("/ar/lab/raining-cats-and-dogs");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("المطر الغزير");
    await page.getByRole("textbox").fill("إنها تمطر بغزارة");
    await page.getByRole("button", { name: "أرسل الترجمة" }).click();
    await expect(page.getByRole("heading", { name: "ترجمات مقترحة" })).toBeVisible();
    // Translation-choice notes are in Arabic too, with quoted English kept left-to-right.
    const notes = page.getByTestId("choice-note");
    await expect(notes.filter({ hasText: "تحييد: يحتفظ بالمعنى" })).toBeVisible();
    await expect(notes.filter({ hasText: "Neutralisation" })).toHaveCount(0);
    await expect(notes.locator('bdi[lang="en"]', { hasText: "have" })).toBeVisible();

    // The dashboard names the activity with the Arabic title.
    await page.goto("/ar/dashboard");
    await expect(page.getByText("ترجمة «المطر الغزير»")).toBeVisible();
  });
});

test("switching language keeps the page and is remembered", async ({ page }) => {
  await signUp(page);
  await page.goto("/en/lab?level=beginner");
  await page.getByRole("link", { name: "العربية" }).first().click();
  await expect(page).toHaveURL(/\/ar\/lab\?level=beginner$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("تدرَّب كمترجم محترف");

  // A link without a locale now opens in Arabic.
  await page.goto("/vocabulary");
  await expect(page).toHaveURL(/\/ar\/vocabulary$/);
});

test("the theme toggle switches to dark and survives a reload without a flash", async ({ page }) => {
  await page.goto("/en");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  // The inline script sets the theme before the first paint, so it is already dark
  // when the HTML has only just been parsed.
  await page.reload({ waitUntil: "commit" });
  await page.waitForFunction(() => document.readyState !== "loading");
  expect(await page.evaluate(() => document.documentElement.getAttribute("data-theme"))).toBe("dark");
  const background = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(background).toBe("rgb(12, 20, 32)");
});

test.describe("with the system in dark mode", () => {
  test.use({ colorScheme: "dark" });

  test("the theme follows the system until a choice is made", async ({ page }) => {
    await signUp(page);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.goto("/en/profile");
    await page.getByRole("radio", { name: "Light" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.getByRole("radio", { name: "System" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  });
});

test("unknown pages show the localized not-found page", async ({ page }) => {
  const response = await page.goto("/ar/no-such-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "ضائع في الترجمة" })).toBeVisible();
});
