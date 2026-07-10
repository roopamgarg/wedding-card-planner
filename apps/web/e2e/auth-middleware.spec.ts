import { expect, test } from "@playwright/test";

// INV-012: middleware protects /w/* and /onboarding; auth routes stay open.
test.describe("auth middleware", () => {
  test("unauthenticated /onboarding redirects to login with redirect param", async ({
    page,
  }) => {
    await page.goto("/onboarding");
    await expect(page).toHaveURL(/\/login\?redirect=%2Fonboarding/);
  });

  test("unauthenticated /w/* redirects to login", async ({ page }) => {
    await page.goto("/w/some-wedding/dashboard");
    await expect(page).toHaveURL(/\/login\?redirect=/);
  });

  test("login and signup are reachable without a session", async ({ page }) => {
    await page.goto("/login");
    await expect(page.getByRole("heading", { name: /Welcome back/ })).toBeVisible();
    await page.goto("/signup");
    await expect(page.getByRole("heading", { name: /Welcome to Invitee/ })).toBeVisible();
  });

  test("auth API is mounted", async ({ request }) => {
    const response = await request.get("/api/auth/ok");
    expect(response.ok()).toBeTruthy();
  });

  test("signup via API creates a session-capable user", async ({ request }) => {
    const email = `e2e-${Date.now()}@example.com`;
    const response = await request.post("/api/auth/sign-up/email", {
      data: { name: "E2E User", email, password: "super-secret-123" },
    });
    expect(response.ok()).toBeTruthy();
  });
});
