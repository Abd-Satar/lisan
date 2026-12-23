import { expect, test, signUp } from "./helpers";

test.beforeEach(async ({ page }) => {
  await signUp(page);
});

test("search finds words in English and in Arabic, best match first", async ({ page }) => {
  await page.goto("/vocabulary?q=without%20prejudice");
  await expect(page.locator("article").first()).toContainText("without prejudice");

  // The headword itself comes before words that only contain it.
  await page.goto("/vocabulary?q=market");
  await expect(page.locator("article").first().locator("h3, span.font-display").first()).toHaveText("market");

  await page.goto(`/vocabulary?q=${encodeURIComponent("تراث")}`);
  await expect(page.locator("article").first()).toContainText("heritage");
  // Arabic vowel marks in the search are ignored.
  await page.goto(`/vocabulary?q=${encodeURIComponent("تُرَاث")}`);
  await expect(page.locator("article").first()).toContainText("heritage");
});

test("the bank holds about a thousand words in each field, in pages", async ({ page }) => {
  await page.goto("/vocabulary");
  await expect(page.getByText(/^7,0\d\d words/)).toBeVisible();
  await expect(page.locator("article")).toHaveCount(24);
  const pager = page.getByRole("navigation", { name: "Pages" });
  await expect(pager).toContainText(/Page 1 of 29\d/);

  const firstOnPage1 = await page.locator("article").first().innerText();
  await pager.getByRole("link", { name: "Next" }).click();
  await expect(page).toHaveURL(/page=2/);
  await expect(pager).toContainText(/Page 2 of/);
  await expect(page.locator("article").first()).not.toHaveText(firstOnPage1);
  await pager.getByRole("link", { name: "Previous" }).click();
  await expect(page).not.toHaveURL(/page=/);

  for (const field of ["general", "literature", "media", "business", "academic", "scientific", "cultural"]) {
    await page.goto(`/vocabulary?subject=${field}`);
    await expect(page.getByText(/^1,0\d\d words/)).toBeVisible();
  }

  // A page past the end shows the last page.
  await page.goto("/vocabulary?subject=literature&page=999");
  await expect(page.getByRole("navigation", { name: "Pages" })).toContainText(/Page (\d+) of \1/);
});

test("words from Wiktionary credit their source", async ({ page }) => {
  await page.goto("/vocabulary?q=nostalgia");
  const card = page.locator("article").first();
  await expect(card).toContainText("حنين");
  await card.getByRole("button", { name: "Show details" }).click();
  await expect(card.getByText("A bittersweet yearning for the things of the past.")).toBeVisible();
  await expect(card.getByRole("link", { name: "Open the Wiktionary entry for “nostalgia”" })).toHaveAttribute(
    "href",
    "https://en.wiktionary.org/wiki/nostalgia#English",
  );
  await expect(page.getByRole("link", { name: "CC BY-SA 4.0" })).toHaveAttribute(
    "href",
    "https://creativecommons.org/licenses/by-sa/4.0/",
  );

  // The LISAN team's own entries carry no such credit.
  await page.goto("/vocabulary?q=revenue");
  await page.locator("article").first().getByRole("button", { name: "Show details" }).click();
  await expect(page.locator("article").first().getByText("From Wiktionary")).toHaveCount(0);
});

test("a word card opens to show definition, examples and the translator's note", async ({ page }) => {
  await page.goto("/vocabulary?q=revenue");
  await page.getByRole("button", { name: "Show details" }).first().click();
  await expect(page.getByText("The income that a business or government receives.")).toBeVisible();
  await expect(page.getByText("ارتفعت إيرادات الشركة بنسبة 12%.")).toBeVisible();
  await expect(page.getByText("Translator’s note:")).toBeVisible();
  await expect(page.getByText("expenditure")).toBeVisible(); // antonym
});

test("the Arabic interface shows Arabic definitions where there are some", async ({ page }) => {
  await page.goto("/ar/vocabulary?q=revenue");
  const card = page.locator("article").first();
  await card.getByRole("button", { name: "عرض التفاصيل" }).click();
  await expect(card.getByTestId("word-definition")).toHaveText("الدخل الذي تحصل عليه شركة أو حكومة.");

  // Wiktionary words are not translated yet: their English definition shows instead.
  await page.goto("/ar/vocabulary?q=nostalgia");
  await page.locator("article").first().getByRole("button", { name: "عرض التفاصيل" }).click();
  await expect(page.getByTestId("word-definition").first()).toHaveText(
    "A bittersweet yearning for the things of the past.",
  );

  // Flashcards too, once the answer is shown.
  await page.goto("/ar/vocabulary?q=revenue");
  await page.getByRole("button", { name: "احفظ «revenue» في كلماتي" }).click();
  await expect(page.getByRole("button", { name: "أزل «revenue» من كلماتي" })).toBeVisible();
  await page.goto("/ar/vocabulary/review");
  await page.getByRole("button", { name: /^اعرض/ }).click();
  await expect(page.getByTestId("card-definition")).toHaveText("الدخل الذي تحصل عليه شركة أو حكومة.");
});

test("save words, then review them as flashcards", async ({ page }) => {
  await page.goto("/vocabulary?q=idiom");
  await page.getByRole("button", { name: "Save “idiom” to my words" }).click();
  await expect(page.getByRole("button", { name: "Remove “idiom” from my words" })).toBeVisible();
  await page.goto("/vocabulary?q=heritage");
  await page.getByRole("button", { name: "Save “heritage” to my words" }).click();
  await expect(page.getByRole("button", { name: "Remove “heritage” from my words" })).toBeVisible();

  // Counts refresh after saving.
  await expect(page.getByRole("link", { name: "Review 2 words" })).toBeVisible();
  await page.goto("/vocabulary?mine=1");
  await expect(page.locator("article")).toHaveCount(2);

  await page.goto("/vocabulary/review");
  await expect(page.getByText("0 / 2")).toBeVisible();
  await page.getByRole("button", { name: "Show meaning" }).click();
  await page.getByRole("button", { name: "I knew it" }).click();
  // A missed card comes back later in the same session.
  await page.getByRole("button", { name: "Show meaning" }).click();
  await page.getByRole("button", { name: "Still learning" }).click();
  await page.getByRole("button", { name: "Show meaning" }).click();
  await page.getByRole("button", { name: "I knew it" }).click();
  await expect(page.getByText("Session complete")).toBeVisible();
  await expect(page.getByText(/2 known · 1 to practise again/)).toBeVisible();

  // Both cards now wait for their next review.
  await page.goto("/vocabulary");
  await expect(page.getByText("All caught up. Nothing to review right now.")).toBeVisible();
});

test("each direction is tracked separately, and the chosen direction is remembered", async ({ page }) => {
  await page.goto("/vocabulary?q=deadline");
  await page.getByRole("button", { name: "Save “deadline” to my words" }).click();
  await expect(page.getByRole("button", { name: "Remove “deadline” from my words" })).toBeVisible();

  // A new word is due in both directions.
  await page.goto("/vocabulary/review");
  const option = (name: string) => page.locator("label", { hasText: name });
  await expect(page.getByRole("radio", { name: /English → Arabic/ })).toBeChecked();
  await expect(option("English → Arabic")).toContainText("1");
  await expect(option("Arabic → English")).toContainText("1");
  await expect(option("Mixed")).toContainText("2");

  // Knowing it English → Arabic leaves Arabic → English still due.
  await expect(page.getByRole("heading", { level: 2 })).toHaveText("deadline");
  await page.getByRole("button", { name: "Show meaning" }).click();
  await page.getByRole("button", { name: "I knew it" }).click();
  await expect(page.getByText("Session complete")).toBeVisible();
  await page.reload();
  await expect(option("English → Arabic")).toContainText("0");
  await expect(option("Arabic → English")).toContainText("1");

  await option("Arabic → English").click();
  await expect(page).toHaveURL(/dir=ar-en/);
  const front = page.getByRole("heading", { level: 2 });
  await expect(front).toHaveText("موعد نهائي");
  await expect(front).toHaveAttribute("lang", "ar");
  await expect(page.getByText("Say the English word out loud, then check.")).toBeVisible();
  await page.getByRole("button", { name: "Show the English" }).click();
  await expect(page.locator('article[data-side="ar-en"]')).toContainText("deadline");
  // Left unanswered, so it is still due.

  // Remembered on the next visit, without the URL parameter.
  await page.goto("/vocabulary/review");
  await expect(page.getByRole("radio", { name: /Arabic → English/ })).toBeChecked();
  await expect(page.getByRole("heading", { level: 2 })).toHaveText("موعد نهائي");

  // The word card shows progress in each direction.
  await page.goto("/vocabulary?q=deadline");
  await page.getByRole("button", { name: "Show details" }).first().click();
  const progress = page.locator("article dl").last();
  await expect(progress).toContainText("English → Arabic");
  await expect(progress).toContainText("1 of 4");
  await expect(progress).toContainText("0 of 4");
});

test("removing a saved word takes it out of My words", async ({ page }) => {
  await page.goto("/vocabulary?q=curb");
  await page.getByRole("button", { name: "Save “curb” to my words" }).click();
  await page.getByRole("button", { name: "Remove “curb” from my words" }).click();
  await expect(page.getByRole("button", { name: "Save “curb” to my words" })).toBeVisible();
  await page.goto("/vocabulary?mine=1");
  await expect(page.getByText("You haven’t saved any words that match.")).toBeVisible();
});

test("profile changes the daily goal shown on the dashboard", async ({ page }) => {
  await page.goto("/profile");
  await page.getByText("10exercises").click();
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText("Saved", { exact: true })).toBeVisible();
  await page.goto("/dashboard");
  await expect(page.getByRole("img", { name: "0 of 10 exercises completed today" })).toBeVisible();
});
