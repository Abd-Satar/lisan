import { expect, test, signUp } from "./helpers";

test.beforeEach(async ({ page }) => {
  await signUp(page);
});

test("the exercise list comes in a new order on each visit", async ({ page }) => {
  const order = async () => {
    await page.goto("/lab");
    return page.locator('a[href^="/en/lab/"]').evaluateAll((links) => links.map((a) => a.getAttribute("href")));
  };
  const first = await order();
  expect(first.length).toBeGreaterThan(5);
  // Two shuffles of 63 exercises practically never match; three tries rule out the odd coincidence.
  let changed = false;
  for (let i = 0; i < 3 && !changed; i++) changed = (await order()).join() !== first.join();
  expect(changed).toBe(true);
  // Same exercises, different order.
  expect((await order()).sort()).toEqual([...first].sort());
});

test("filters exercises by direction, level and subject", async ({ page }) => {
  await page.goto("/lab?dir=ar-en");
  const cards = page.locator('a[href^="/en/lab/"]');
  await expect(cards.first()).toBeVisible();
  for (const badge of await cards.locator("span", { hasText: /^AR/ }).allInnerTexts()) {
    expect(badge.replace(/\s+/g, "")).toBe("AREN");
  }

  await page.goto("/lab?dir=en-ar&level=beginner&subject=cultural");
  await expect(cards).toHaveCount(1);
  await expect(cards.first()).toContainText("Raining cats and dogs");

  // Every subject has every level in both directions.
  await page.goto("/lab?subject=literature&level=beginner");
  await expect(cards).toHaveCount(3);
  await expect(page.locator('a[href="/en/lab/little-boat"]')).toContainText("The little boat");
  await expect(page.locator('a[href="/en/lab/grandmothers-stories"]')).toContainText("Grandmother's stories");
  await expect(page.locator('a[href="/en/lab/old-cat"]')).toContainText("The old cat");
});

test("translate English → Arabic, then review suggestions, choices and key terms", async ({ page }) => {
  await page.goto("/lab/raining-cats-and-dogs");
  const box = page.getByRole("textbox", { name: /Your translation/ });
  await expect(box).toHaveAttribute("dir", "rtl");
  await box.fill("إنها تمطر بغزارة، فلنبق في المنزل ونشرب الشاي.");
  await page.getByRole("button", { name: "Submit translation" }).click();

  // The grade comes first: an automatic estimate, as AI grading is off in tests.
  const grade = page.locator('section[aria-labelledby="grade-title"]');
  await expect(grade).toContainText("Your grade");
  await expect(grade).toContainText("Automatic estimate");
  await expect(grade.getByTestId("grade-score")).toHaveText(/^\d{1,3}$/);
  await expect(grade).toContainText("Meaning");

  await expect(page.getByRole("heading", { name: "Suggested translations" })).toBeVisible();
  await expect(page.getByText("Model translation", { exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Translation choices" })).toBeVisible();
  await expect(page.getByLabel("Avoid").first()).toBeVisible();
  await expect(page.getByTestId("choice-note").filter({ hasText: "Neutralisation" })).toBeVisible();
  await expect(page.locator("#terms-title").locator("..")).toContainText("3 of 3");

  await page.getByRole("radio", { name: /Confident/ }).click();
  await expect(page.getByRole("radio", { name: /Confident/ })).toHaveAttribute("aria-checked", "true");
  await expect(page.getByRole("link", { name: /^Next:/ })).toBeVisible();

  // The exercise now shows as done in the Lab.
  await page.goto("/lab?dir=en-ar&level=beginner&subject=cultural");
  await expect(page.locator('a[href="/en/lab/raining-cats-and-dogs"]')).toContainText("Done");
});

test("translate Arabic → English and get partial key-term credit", async ({ page }) => {
  await page.goto("/lab/make-yourself-at-home");
  const box = page.getByRole("textbox", { name: /Your translation/ });
  await expect(box).toHaveAttribute("dir", "ltr");
  await box.fill("My neighbour told me the house is mine, then he wanted me to eat with them.");
  await page.getByRole("button", { name: "Submit translation" }).click();
  await expect(page.locator("#terms-title").locator("..")).toContainText("1 of 4");
});

test("a model-quality translation grades as Professional; one in the wrong language as Needs work", async ({ page }) => {
  await page.goto("/lab/library-opening-hours");
  const box = page.getByRole("textbox", { name: /Your translation/ });
  await box.fill("تفتح المكتبة أبوابها في التاسعة صباحًا، ويمكن للطلاب استعارة ما يصل إلى خمسة كتب في المرة الواحدة.");
  await page.getByRole("button", { name: "Submit translation" }).click();
  await expect(page.getByTestId("grade-level")).toHaveText("Professional");
  await expect(page.getByTestId("grade-score")).toHaveText("100");

  await page.getByRole("button", { name: "Revise and resubmit" }).click();
  await box.fill("The library opens at nine in the morning.");
  await page.getByRole("button", { name: "Submit translation" }).click();
  await expect(page.getByTestId("grade-level")).toHaveText("Needs work");
  await expect(page.getByTestId("grade-score")).toHaveText("0");
  await expect(page.getByText("Your translation isn’t in Arabic.")).toBeVisible();
});

test("an unsent draft survives a reload", async ({ page }) => {
  await page.goto("/lab/friday-market");
  await page.getByRole("textbox", { name: /Your translation/ }).fill("On Friday my brother and I");
  await page.waitForTimeout(600); // the draft saves after a short pause in typing
  await page.reload();
  await expect(page.getByRole("textbox", { name: /Your translation/ })).toHaveValue("On Friday my brother and I");
});

test("submitting counts towards the daily goal and the streak", async ({ page }) => {
  await page.goto("/lab/match-postponed");
  await page.getByRole("textbox", { name: /Your translation/ }).fill("تأجلت المباراة بسبب الأمطار الغزيرة.");
  await page.getByRole("button", { name: "Submit translation" }).click();
  await expect(page.getByRole("heading", { name: "Suggested translations" })).toBeVisible();

  await page.goto("/dashboard");
  await expect(page.getByRole("img", { name: "1 of 3 exercises completed today" })).toBeVisible();
  await expect(page.getByText("1 day", { exact: true })).toBeVisible();
  await expect(page.getByText("Translated “Match postponed”")).toBeVisible();
});
