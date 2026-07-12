import { expect, test } from "@playwright/test";
import { signupAndCreateWedding } from "./helpers";

// INV-063: duplicate names dedupe the slug; events step is skippable.
test.describe("onboarding edge cases", () => {
  test("duplicate couple names get a deduped slug", async ({ page }) => {
    const slug = await signupAndCreateWedding(page, "Dupe");

    // Same user creates a second wedding with the same names
    await page.goto("/onboarding");
    const base = slug.replace("-and-partner", "");
    await page.getByLabel("Partner 1 name").fill(base);
    await page.getByLabel("Partner 2 name").fill("Partner");
    await page.getByRole("button", { name: "Next", exact: true }).click();
    await page.getByRole("button", { name: "Next", exact: true }).click();
    await page.getByRole("button", { name: "Create Wedding" }).click();

    await expect(page).toHaveURL(new RegExp(`/w/${slug}-2/dashboard`));
  });

  test("events step can be skipped; events page shows the empty state", async ({
    page,
  }) => {
    const stamp = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
    await page.request.post("/api/auth/sign-up/email", {
      data: {
        name: "Skip Tester",
        email: `skip-${stamp}@example.com`,
        password: "super-secret-123",
      },
    });

    await page.goto("/onboarding");
    await page.getByLabel("Partner 1 name").fill(`Skip${stamp}`);
    await page.getByLabel("Partner 2 name").fill("Partner");
    await page.getByRole("button", { name: "Next", exact: true }).click();

    await page.getByRole("button", { name: "Skip for now" }).click();
    await expect(page.getByText(/coming soon/)).toBeVisible(); // co-planner stub
    await page.getByRole("button", { name: "Create Wedding" }).click();

    const slug = `skip${stamp}-and-partner`;
    await expect(page).toHaveURL(new RegExp(`/w/${slug}/dashboard`));

    await page.goto(`/w/${slug}/events`);
    await expect(page.getByText("Add your wedding celebrations")).toBeVisible();
  });
});
