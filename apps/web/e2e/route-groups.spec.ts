import { expect, test } from "@playwright/test";

// INV-018: four route groups exist; marketing keeps Navbar + Footer;
// INV-016: marketing routes do not load antd styles.
test.describe("route groups", () => {
  test("marketing / renders with Navbar and Footer", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: /Invitee/ }).first()).toBeVisible();
    await expect(page.getByText(/All rights reserved/)).toBeAttached();
  });

  test("marketing page does not load antd styles", async ({ page }) => {
    await page.goto("/");
    const antdStyles = await page.evaluate(
      () => document.querySelectorAll('style[data-rc-order], [class*="ant-"]').length
    );
    expect(antdStyles).toBe(0);
  });

  test("auth, app, and public routes respond", async ({ page }) => {
    await page.goto("/login");
    await expect(page.getByRole("heading", { name: /Log in to Invitee/ })).toBeVisible();

    await page.goto("/signup");
    await expect(page.getByRole("heading", { name: /Create your Invitee account/ })).toBeVisible();

    await page.goto("/i/some-token");
    await expect(page.getByRole("heading", { name: /You’re invited/ })).toBeVisible();

    await page.goto("/rsvp/some-token");
    await expect(page.getByRole("heading", { name: /^RSVP$/ })).toBeVisible();
  });
});
