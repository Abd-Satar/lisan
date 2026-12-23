import { expect, test, latestResetToken, PASSWORD, signIn, signUp } from "./helpers";

test("signed-out visitors are sent to sign-in, then back where they were going", async ({ page }) => {
  const { email } = await signUp(page);
  await page.context().clearCookies();

  await page.goto("/vocabulary");
  await expect(page).toHaveURL(/\/en\/sign-in\?next=%2Fen%2Fvocabulary$/);

  await page.getByLabel("Email").fill(email);
  await page.locator("#password").fill(PASSWORD);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/vocabulary$/);
});

test("signed-in visitors skip the sign-in page", async ({ page }) => {
  await signUp(page);
  await page.goto("/sign-in");
  await expect(page).toHaveURL(/\/dashboard$/);
});

test("a wrong password shows a clear error", async ({ page }) => {
  const { email } = await signUp(page);
  await page.context().clearCookies();
  await signIn(page, email, "not-the-password");
  await expect(page.locator("form").getByRole("alert")).toHaveText("That email and password don’t match.");
});

test("an existing email can't sign up twice", async ({ page }) => {
  const { email } = await signUp(page);
  await page.context().clearCookies();
  await page.goto("/sign-up");
  await page.getByLabel("Your name").fill("Someone Else");
  await page.getByLabel("Email").fill(email);
  await page.locator("#password").fill(PASSWORD);
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page.locator("form").getByRole("alert")).toContainText("already exists");
});

test("signing out ends the session", async ({ page }) => {
  await signUp(page);
  await page.goto("/profile");
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/\/en$/);
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/sign-in/);
});

test("password reset: request a link, set a new password, sign in with it", async ({ page }) => {
  const { email } = await signUp(page);
  await page.context().clearCookies();

  await page.goto("/sign-in");
  await page.getByRole("link", { name: "Forgot password?" }).click();
  await expect(page.getByRole("heading", { name: "Reset your password" })).toBeVisible();
  await page.getByLabel("Email").fill(email);
  await page.getByRole("button", { name: "Send reset link" }).click();
  await expect(page.getByRole("status")).toContainText("Check your email");

  // The emailed link goes through Better Auth, which redirects to /reset-password?token=…
  const token = await latestResetToken(email);
  await page.goto(`/api/auth/reset-password/${token}?callbackURL=%2Freset-password`);
  await expect(page).toHaveURL(/\/reset-password\?token=/);

  await page.getByLabel("New password", { exact: true }).fill("a-new-password");
  await page.getByLabel("Confirm new password").fill("a-new-password");
  await page.getByRole("button", { name: "Change password" }).click();
  await expect(page.getByRole("status")).toContainText("Password changed");

  // The link works once.
  await page.goto(`/reset-password?token=${token}`);
  await page.getByLabel("New password", { exact: true }).fill("another-password");
  await page.getByLabel("Confirm new password").fill("another-password");
  await page.getByRole("button", { name: "Change password" }).click();
  await expect(page.locator("form").getByRole("alert")).toContainText("expired or was already used");

  await signIn(page, email, PASSWORD);
  await expect(page.locator("form").getByRole("alert")).toBeVisible();
  await signIn(page, email, "a-new-password");
  await expect(page).toHaveURL(/\/dashboard$/);
});

test("the reset form asks for a new link when the token is missing", async ({ page }) => {
  await page.goto("/reset-password");
  await expect(page.getByRole("main").getByRole("alert")).toContainText("expired or was already used");
  await expect(page.getByRole("link", { name: "Send a new link" })).toBeVisible();
});

test("asking to reset an unknown email gives the same answer", async ({ page }) => {
  await page.goto("/forgot-password");
  await page.getByLabel("Email").fill("nobody.here@example.com");
  await page.getByRole("button", { name: "Send reset link" }).click();
  await expect(page.getByRole("status")).toContainText("If an account exists");
});

test("repeated sign-in attempts from one address are rate limited", async ({ page }) => {
  // Better Auth allows 3 sign-in attempts per 10 seconds from one IP address in production.
  for (let i = 0; i < 4; i++) await signIn(page, "nobody.here@example.com", "wrong-password");
  await expect(page.locator("form").getByRole("alert")).toHaveText("Too many attempts. Please wait a moment and try again.");
});
