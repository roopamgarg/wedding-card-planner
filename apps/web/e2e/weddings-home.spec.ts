import { expect, test } from "@playwright/test";
import { signupAndCreateWedding } from "./helpers";

// INV-072: post-login wedding picker.
test.describe("my weddings home", () => {
  test("zero weddings still routes to onboarding", async ({ page }) => {
    const stamp = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
    await page.request.post("/api/auth/sign-up/email", {
      data: {
        name: "Fresh User",
        email: `fresh-${stamp}@example.com`,
        password: "super-secret-123",
      },
    });
    await page.goto("/weddings");
    await expect(page).toHaveURL(/\/onboarding$/);
  });

  test("existing weddings appear as cards; click opens the dashboard", async ({
    page,
  }) => {
    const slug = await signupAndCreateWedding(page, "Picker");

    await page.goto("/weddings");
    await expect(page.getByTestId("wedding-cards")).toBeVisible();
    await expect(page.getByTestId(`wedding-card-${slug}`)).toBeVisible();
    await expect(page.getByRole("link", { name: /Plan another wedding/ })).toBeVisible();

    await page.getByTestId(`wedding-card-${slug}`).click();
    await expect(page).toHaveURL(new RegExp(`/w/${slug}/dashboard`));

    // Sidebar wordmark leads back to the picker
    await page.getByRole("link", { name: "Invitee" }).click();
    await expect(page).toHaveURL(/\/weddings$/);
  });

  test("a second wedding shows as a second card", async ({ page }) => {
    const slug = await signupAndCreateWedding(page, "Second");

    await page.goto("/onboarding");
    await page.getByLabel("Partner 1 name").fill("Another");
    await page.getByLabel("Partner 2 name").fill("Couple");
    await page.getByRole("button", { name: "Next", exact: true }).click();
    await page.getByRole("button", { name: "Next", exact: true }).click();
    await page.getByRole("button", { name: "Create Wedding" }).click();
    await expect(page).toHaveURL(/\/w\/another-and-couple.*\/dashboard/);

    await page.goto("/weddings");
    await expect(page.getByTestId(`wedding-card-${slug}`)).toBeVisible();
    await expect(page.getByTestId(/wedding-card-another-and-couple/)).toBeVisible();
  });
});
