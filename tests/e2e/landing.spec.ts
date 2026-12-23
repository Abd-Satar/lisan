import { expect, test } from "./helpers";

test("the seven fields are tabs that show random words, clauses, idioms and collocations", async ({ page }) => {
  await page.goto("/en");
  const tabs = page.getByRole("tablist", { name: "Fields of translation" }).getByRole("tab");
  await expect(tabs).toHaveCount(7);
  await expect(tabs.first()).toHaveAttribute("aria-selected", "true");

  const panel = page.getByRole("tabpanel");
  for (const kind of ["Words", "Clauses", "Idioms", "Collocations"]) {
    await expect(panel.getByRole("heading", { name: kind })).toBeVisible();
  }

  // Choosing Business shows business language and links to Business exercises.
  await page.getByRole("tab", { name: /^Business/ }).click();
  await expect(page.getByRole("tab", { name: /^Business/ })).toHaveAttribute("aria-selected", "true");
  await expect(panel).toHaveAttribute("aria-labelledby", "field-tab-business");
  await expect(panel.locator('[data-kind="idioms"] li')).toHaveCount(3);
  await expect(panel.locator('[data-kind="idioms"] li [lang="ar"]').first()).toHaveAttribute("dir", "rtl");
  await expect(page.getByRole("link", { name: "Practise Business texts in the Lab" })).toHaveAttribute(
    "href",
    "/en/lab?subject=business",
  );

  // Words come from the Vocabulary Builder's bank: a sample of about 24 per field, not the 5 built in.
  const seen = new Set<string>();
  for (let i = 0; i < 6; i++) {
    for (const text of await panel.locator('[data-kind="words"] li [lang="en"]').allInnerTexts()) seen.add(text);
    await page.getByRole("button", { name: "Show others" }).click();
  }
  expect(seen.size).toBeGreaterThan(5);

  // "Show others" draws a different set.
  const before = await panel.locator("li").allInnerTexts();
  await page.getByRole("button", { name: "Show others" }).click();
  await expect.poll(() => panel.locator("li").allInnerTexts()).not.toEqual(before);

  // Arrow keys move between fields.
  await page.getByRole("tab", { name: /^Business/ }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: /^Academic/ })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tab", { name: /^Academic/ })).toBeFocused();
});

test("in Arabic the fields read right to left and the arrow keys follow", async ({ page }) => {
  await page.goto("/ar");
  await expect(page.getByRole("tablist", { name: "مجالات الترجمة" })).toBeVisible();
  await page.getByRole("tab", { name: /^أدبية/ }).click();
  await expect(page.getByRole("tabpanel").getByRole("heading", { name: "تعابير اصطلاحية" })).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await expect(page.getByRole("tab", { name: /^إعلامية/ })).toHaveAttribute("aria-selected", "true");
});

test("the specimen card shows a new example on each click, each once before any repeats", async ({ page }) => {
  await page.goto("/en");
  const source = page.getByTestId("specimen-source");
  await expect(source).toContainText("cats and dogs");
  await expect(page.getByText("Source · English")).toBeVisible();

  const seen = new Set([await source.innerText()]);
  let sawArabic = false;
  for (let i = 0; i < 15; i++) {
    const before = await source.innerText();
    await page.getByRole("button", { name: "Another example" }).click();
    await expect(source).not.toHaveText(before);
    seen.add(await source.innerText());
    if ((await source.getAttribute("lang")) === "ar") {
      sawArabic = true;
      await expect(source).toHaveAttribute("dir", "rtl");
      await expect(page.getByText("Source · Arabic")).toBeVisible();
    }
  }
  // 16 examples: the first plus 15 clicks show every one.
  expect(seen.size).toBe(16);
  expect(sawArabic).toBe(true);
});

test("in Arabic, the specimen notes are in Arabic", async ({ page }) => {
  await page.goto("/ar");
  await expect(page.getByText("ترجمة حرفية لا تعني شيئًا للقارئ العربي.")).toBeVisible();
  await page.getByRole("button", { name: "مثال آخر" }).click();
  await expect(page.getByText("ترجمة حرفية لا تعني شيئًا للقارئ العربي.")).toHaveCount(0);
});
