import { expect, test } from "@playwright/test";

// Epic 4 journey: signup → 3-step wizard → wedding dashboard.
test.describe("onboarding journey", () => {
  test("wizard creates the wedding and redirects to its dashboard", async ({
    page,
  }) => {
    const stamp = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
    await page.request.post("/api/auth/sign-up/email", {
      data: {
        name: "Onboarding Tester",
        email: `onboard-${stamp}@example.com`,
        password: "super-secret-123",
      },
    });

    await page.goto("/onboarding");

    // Step 1 — couple (unique names keep the slug deterministic per run)
    await page.getByLabel("Partner 1 name").fill(`Priya${stamp}`);
    await page.getByLabel("Partner 2 name").fill("Rahul");
    await page.getByRole("button", { name: "Next", exact: true }).click();

    // Step 2 — events: drop Reception, keep the rest
    await page.getByLabel("Include Reception").click();
    await page.getByRole("button", { name: "Next", exact: true }).click();

    // Step 3 — theme + submit
    await page.getByRole("radio", { name: "Emerald Royale" }).click();
    await page.getByRole("button", { name: "Create Wedding" }).click();

    await expect(page).toHaveURL(
      new RegExp(`/w/priya${stamp}-and-rahul/dashboard`)
    );
    await expect(page.getByTestId("topbar-slug")).toHaveText(
      `priya${stamp}-and-rahul`
    );
  });
});
