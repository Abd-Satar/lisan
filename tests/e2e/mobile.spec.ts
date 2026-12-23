import { expect, test, signUp } from "./helpers";

test("the bottom tab bar navigates and marks the current tab", async ({ page }) => {
  await signUp(page);
  const tabs = page.getByRole("navigation", { name: "Main" }).filter({ visible: true });
  await expect(tabs).toHaveCount(1);

  await tabs.getByRole("link", { name: "Lab" }).click();
  await expect(page).toHaveURL(/\/lab$/);
  await expect(tabs.getByRole("link", { name: "Lab" })).toHaveAttribute("aria-current", "page");

  await tabs.getByRole("link", { name: "Words" }).click();
  await expect(page).toHaveURL(/\/vocabulary$/);
  await expect(tabs.getByRole("link", { name: "Words" })).toHaveAttribute("aria-current", "page");
});

test("an exercise can be completed on a phone", async ({ page }) => {
  await signUp(page);
  await page.goto("/lab/submit-research-paper");
  await page.getByRole("textbox", { name: /Your translation/ }).fill("Students must submit the paper by the end of the month.");
  await page.getByRole("button", { name: "Submit translation" }).click();
  await expect(page.locator("#terms-title").locator("..")).toContainText("3 of 3");
});

test("pages fit the screen without sideways scrolling", async ({ page }) => {
  await signUp(page);
  for (const path of ["/", "/dashboard", "/lab", "/lab/indemnity-clause", "/translate", "/vocabulary", "/profile"]) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `${path} scrolls sideways`).toBeLessThanOrEqual(0);
  }
});
