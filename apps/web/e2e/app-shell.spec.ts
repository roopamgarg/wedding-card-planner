import { expect, test } from "@playwright/test";
import { signupAndCreateWedding } from "./helpers";

// INV-017: sidebar nav, active route highlight, slug in header.
// The dashboard page enforces real wedding access now, so the shell is
// exercised against a wedding the user actually owns.
test.describe("app shell", () => {
  test("renders sidebar nav, slug, and active highlight", async ({ page }) => {
    const slug = await signupAndCreateWedding(page, "Shell");
    await page.goto(`/w/${slug}/dashboard`);

    for (const label of ["Dashboard", "Events", "Guests", "Studio", "Share", "RSVP", "Settings"]) {
      await expect(page.getByRole("link", { name: label, exact: true })).toBeVisible();
    }
    await expect(page.getByTestId("topbar-slug")).toHaveText(slug);
    await expect(page.locator(".ant-menu-item-selected")).toContainText("Dashboard");
  });
});
