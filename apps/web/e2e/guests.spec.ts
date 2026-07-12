import { expect, test } from "@playwright/test";
import { signupAndCreateWedding } from "./helpers";

// Epic 6 journey: add guest → circle → matrix toggle → reload → persisted.
test.describe("guests", () => {
  test("guest lifecycle: add, assign circle, search", async ({ page }) => {
    const slug = await signupAndCreateWedding(page, "Guests");
    await page.goto(`/w/${slug}/guests`);

    await expect(
      page.getByText("Your guest list is empty — add your first guest")
    ).toBeVisible();

    // Add two guests
    for (const [name, phone] of [
      ["Asha Kapoor", "+919876543210"],
      ["Raj Patel", "+919000000001"],
    ]) {
      await page.getByRole("button", { name: "New Guest" }).first().click();
      await page.getByLabel("Guest name").fill(name);
      await page.getByLabel("Guest phone").fill(phone);
      await page.getByRole("button", { name: "Add Guest" }).click();
      await expect(page.getByText(name)).toBeVisible();
    }

    // Assign Asha to Family
    await page.getByLabel("Circle for Asha Kapoor").click();
    await page.getByTitle("Family").locator("div").click();

    // Search narrows the table
    await page.getByLabel("Search guests").fill("Raj");
    await expect(page.getByText("Raj Patel")).toBeVisible();
    await expect(page.getByText("Asha Kapoor")).not.toBeVisible();
  });

  test("circle create and guarded delete", async ({ page }) => {
    const slug = await signupAndCreateWedding(page, "Circles");
    await page.goto(`/w/${slug}/guests`);

    await page.getByLabel("New circle name").fill("College Friends");
    await page.getByRole("button", { name: "Create circle" }).click();
    await expect(page.getByText("College Friends")).toBeVisible();

    // Deleting an empty circle works
    await page.getByRole("button", { name: "Delete College Friends" }).click();
    await page.getByRole("button", { name: "Delete", exact: true }).click();
    await expect(page.getByText("College Friends", { exact: true })).not.toBeVisible();
  });

  test("paste import adds guests in bulk with preview", async ({ page }) => {
    const slug = await signupAndCreateWedding(page, "Paste");
    await page.goto(`/w/${slug}/guests`);

    await page.getByRole("button", { name: "Paste import" }).click();
    await page
      .getByLabel("Guest list paste area")
      .fill("Neha Sharma, neha@example.com\nVikram Singh, +919812345678\n+919999999999");
    await expect(page.getByTestId("paste-preview")).toContainText("2 guests detected");
    await expect(page.getByTestId("paste-preview")).toContainText("1 lines skipped");
    await page.getByRole("button", { name: "Add 2 guests" }).click();

    await expect(page.getByText("Neha Sharma")).toBeVisible();
    await expect(page.getByText("Vikram Singh")).toBeVisible();
  });

  test("access matrix toggle persists across reload", async ({ page }) => {
    const slug = await signupAndCreateWedding(page, "Matrix");
    await page.goto(`/w/${slug}/guests`);

    await page.getByRole("button", { name: "New Guest" }).first().click();
    await page.getByLabel("Guest name").fill("Matrix Guest");
    await page.getByRole("button", { name: "Add Guest" }).click();
    await expect(page.getByText("Matrix Guest")).toBeVisible();

    await page.getByRole("link", { name: /invited to what/ }).click();
    await expect(page).toHaveURL(new RegExp(`/w/${slug}/guests/matrix`));

    const cell = page
      .getByTestId("access-matrix")
      .getByLabel("Matrix Guest invited to Haldi");
    await expect(cell).not.toBeChecked();
    // Wait for the server action POST to land before reloading, or the
    // in-flight write gets aborted by navigation.
    const toggleSaved = page.waitForResponse((r) => r.request().method() === "POST");
    await cell.click();
    await expect(cell).toBeChecked();
    await toggleSaved;

    await page.reload();
    await expect(
      page.getByTestId("access-matrix").getByLabel("Matrix Guest invited to Haldi")
    ).toBeChecked();

    // Bulk select-all for Wedding
    const bulkSaved = page.waitForResponse((r) => r.request().method() === "POST");
    await page.getByLabel("Select all for Wedding").click();
    await bulkSaved;
    await page.reload();
    await expect(
      page.getByTestId("access-matrix").getByLabel("Matrix Guest invited to Wedding")
    ).toBeChecked();
  });
});
