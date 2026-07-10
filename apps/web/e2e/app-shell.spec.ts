import { expect, test } from "@playwright/test";

// INV-017: sidebar nav, active route highlight, slug in header.
test.describe("app shell", () => {
  test.beforeEach(async ({ page }) => {
    const email = `shell-${Date.now()}-${Math.random().toString(36).slice(2)}@example.com`;
    const response = await page.request.post("/api/auth/sign-up/email", {
      data: { name: "Shell Tester", email, password: "super-secret-123" },
    });
    expect(response.ok()).toBeTruthy();
  });

  test("renders sidebar nav and slug in the topbar", async ({ page }) => {
    await page.goto("/w/e2e-shell-wedding/dashboard");

    for (const label of ["Dashboard", "Events", "Guests", "Studio", "Share", "RSVP", "Settings"]) {
      await expect(page.getByRole("link", { name: label })).toBeVisible();
    }
    await expect(page.getByTestId("topbar-slug")).toHaveText("e2e-shell-wedding");
  });

  test("highlights the active route", async ({ page }) => {
    await page.goto("/w/e2e-shell-wedding/dashboard");
    await expect(page.locator(".ant-menu-item-selected")).toContainText("Dashboard");
  });
});
