import { expect, test } from "@playwright/test";

// INV-055: first authenticated screens carry the landing brand
// (Playfair serif, burgundy, cream surface). Copy handoff into
// onboarding completes with INV-022/026.
test.describe("landing→app brand continuity", () => {
  test("auth screens use brand serif and burgundy", async ({ page }) => {
    await page.goto("/login");
    const wordmark = page.getByText("Invitee", { exact: true });
    await expect(wordmark).toBeVisible();
    const { fontFamily, color } = await wordmark.evaluate((el) => {
      const s = getComputedStyle(el);
      return { fontFamily: s.fontFamily, color: s.color };
    });
    expect(fontFamily).toContain("Playfair Display");
    expect(color).toBe("rgb(128, 0, 32)"); // #800020
  });

  test("auth surface matches landing cream", async ({ page }) => {
    await page.goto("/login");
    const bg = await page
      .locator("body")
      .evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(bg).toBe("rgb(251, 249, 245)"); // #fbf9f5
  });
});
