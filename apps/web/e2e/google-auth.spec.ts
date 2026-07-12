import { expect, test } from "@playwright/test";

// INV-066/067: button renders and initiates the OAuth redirect.
// The dev server has dummy Google credentials; the full consent flow is a
// manual check (real credentials can't run in CI).
test.describe("login with Google", () => {
  test("button renders on login and signup", async ({ page }) => {
    await page.goto("/login");
    await expect(
      page.getByRole("button", { name: /Continue with Google/ })
    ).toBeVisible();
    await page.goto("/signup");
    await expect(
      page.getByRole("button", { name: /Continue with Google/ })
    ).toBeVisible();
  });

  test("clicking initiates a redirect toward accounts.google.com", async ({
    page,
  }) => {
    // Don't actually hit Google — intercept and abort the external nav.
    await page.route("https://accounts.google.com/**", (route) => route.abort());

    await page.goto("/login");
    const googleNav = page.waitForRequest((request) =>
      request.url().startsWith("https://accounts.google.com/")
    );
    await page.getByRole("button", { name: /Continue with Google/ }).click();
    const request = await googleNav;

    const url = new URL(request.url());
    expect(url.pathname).toContain("/o/oauth2");
    expect(url.searchParams.get("client_id")).toContain("dummy-client-id");
    expect(url.searchParams.get("redirect_uri")).toContain("/api/auth/callback/google");
  });
});
