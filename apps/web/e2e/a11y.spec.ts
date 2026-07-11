import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { signupAndCreateWedding } from "./helpers";

// INV-058: WCAG A/AA baseline — no serious or critical violations on key pages.
async function expectNoSeriousViolations(page: import("@playwright/test").Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa"])
    .analyze();
  const serious = results.violations.filter((v) =>
    ["serious", "critical"].includes(v.impact ?? "")
  );
  expect(
    serious.map((v) => `${v.id}: ${v.nodes.length} nodes — ${v.help}`)
  ).toEqual([]);
}

test.describe("accessibility baseline", () => {
  test("login page", async ({ page }) => {
    await page.goto("/login");
    await expectNoSeriousViolations(page);
  });

  test("guests + matrix pages", async ({ page }) => {
    const slug = await signupAndCreateWedding(page, "Axe");
    await page.goto(`/w/${slug}/guests`);
    await expectNoSeriousViolations(page);
    await page.goto(`/w/${slug}/guests/matrix`);
    await expectNoSeriousViolations(page);
  });

  test("matrix supports keyboard toggling", async ({ page }) => {
    const slug = await signupAndCreateWedding(page, "Kbd");
    await page.goto(`/w/${slug}/guests`);
    await page.getByRole("button", { name: "New Guest" }).first().click();
    await page.getByLabel("Guest name").fill("Keyboard Guest");
    await page.getByRole("button", { name: "Add Guest" }).click();
    await expect(page.getByText("Keyboard Guest")).toBeVisible();

    await page.goto(`/w/${slug}/guests/matrix`);
    const cell = page
      .getByTestId("access-matrix")
      .getByLabel("Keyboard Guest invited to Haldi");
    await cell.focus();
    await page.keyboard.press("Space");
    await expect(cell).toBeChecked();
  });
});
