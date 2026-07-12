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
    await expect(page.getByRole("heading", { name: /Welcome back/ })).toBeVisible();

    await page.goto("/signup");
    await expect(page.getByRole("heading", { name: /Welcome to Invitee/ })).toBeVisible();

    // Public token routes are live now — unknown tokens 404 (covered in
    // depth by public.spec.ts).
    const invite = await page.goto("/i/some-token");
    expect(invite?.status()).toBe(404);

    const rsvp = await page.goto("/rsvp/some-token");
    expect(rsvp?.status()).toBe(404);
  });
});
