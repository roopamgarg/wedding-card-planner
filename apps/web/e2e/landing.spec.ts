import { expect, test } from "@playwright/test";

// INV-064 acceptance: every landing section renders via Next.js.
test.describe("marketing landing page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("hero renders the headline", async ({ page }) => {
    await expect(
      page.getByRole("heading", { level: 1, name: /One place to/ })
    ).toBeVisible();
  });

  test("all landing sections are present", async ({ page }) => {
    await expect(page.locator("#features")).toBeAttached();
    await expect(page.locator("#how-it-works")).toBeAttached();
    await expect(page.locator("#templates")).toBeAttached();
    await expect(page.locator("#for-printers")).toBeAttached();
  });

  test("section headings render", async ({ page }) => {
    for (const heading of [
      /From guest list to sent invite/,
      /Beautiful invites\. Made for every kind of celebration/,
      /Delight your customers\. Grow your business/,
    ]) {
      await page
        .getByRole("heading", { level: 2, name: heading })
        .scrollIntoViewIfNeeded();
      await expect(
        page.getByRole("heading", { level: 2, name: heading })
      ).toBeVisible();
    }
  });

  test("footer renders", async ({ page }) => {
    await expect(page.getByText(/Invitee\. All rights reserved\./)).toBeAttached();
  });
});
