import { expect, test } from "@playwright/test";

// Epic 3 journey: signup → onboarding → sign out → log back in.
test.describe("auth journey", () => {
  test("signup through the UI lands on onboarding, then login works", async ({
    page,
  }) => {
    const email = `journey-${Date.now()}-${Math.random().toString(36).slice(2)}@example.com`;
    const password = "super-secret-123";

    await page.goto("/signup");
    await page.getByLabel("Your name").fill("Journey Tester");
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Password").fill(password);
    await page.getByRole("button", { name: "Create account" }).click();
    await expect(page).toHaveURL(/\/onboarding$/, { timeout: 15000 });

    await page.request.post("/api/auth/sign-out", { data: {} });

    await page.goto("/login");
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Password").fill(password);
    await page.getByRole("button", { name: "Log in with email" }).click();
    await expect(page).toHaveURL(/\/onboarding$/, { timeout: 15000 });
  });

  test("bad credentials show an inline error", async ({ page }) => {
    await page.goto("/login");
    await page.getByLabel("Email").fill("ghost@example.com");
    await page.getByLabel("Password").fill("wrong-password");
    await page.getByRole("button", { name: "Log in with email" }).click();
    await expect(page.getByText("Invalid email or password.")).toBeVisible();
    await expect(page).toHaveURL(/\/login/);
  });

  test("invalid input shows a validation message", async ({ page }) => {
    await page.goto("/signup");
    // Name left empty; email/password valid so the browser lets the form submit.
    await page.getByLabel("Email").fill("valid@example.com");
    await page.getByLabel("Password").fill("super-secret-123");
    await page.getByRole("button", { name: "Create account" }).click();
    await expect(page.getByText("Tell us your name")).toBeVisible();
  });
});
