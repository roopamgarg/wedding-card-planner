import { expect, test } from "@playwright/test";

// INV-019/020: marketing CTAs route into the product funnel.
test.describe("landing → app bridge", () => {
  test("navbar Get Started goes to /signup and Log in to /login", async ({
    page,
  }) => {
    await page.goto("/");
    await page
      .getByRole("banner")
      .getByRole("link", { name: /Get Started/ })
      .click();
    await expect(page).toHaveURL(/\/signup$/);

    await page.goto("/");
    await page.getByRole("banner").getByRole("link", { name: "Log in" }).click();
    await expect(page).toHaveURL(/\/login$/);
  });

  test("hero primary CTA goes to /signup, secondary anchors to how-it-works", async ({
    page,
  }) => {
    await page.goto("/");
    const hero = page.locator("main");
    await expect(
      hero.getByRole("link", { name: /Get Started/ }).first()
    ).toHaveAttribute("href", "/signup");
    await expect(
      hero.getByRole("link", { name: /See How It Works/ })
    ).toHaveAttribute("href", "#how-it-works");
  });
});
