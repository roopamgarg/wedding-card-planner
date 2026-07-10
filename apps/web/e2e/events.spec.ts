import { expect, test } from "@playwright/test";
import { signupAndCreateWedding } from "./helpers";

// Epic 5 journey: add → edit → toggle → reorder → delete through the page.
test.describe("events page", () => {
  test("full event lifecycle", async ({ page }) => {
    const slug = await signupAndCreateWedding(page, "Events");
    await page.goto(`/w/${slug}/events`);

    // Onboarding created the four defaults.
    await expect(page.getByText("Haldi")).toBeVisible();
    await expect(page.getByText("Reception")).toBeVisible();

    // Add
    await page.getByRole("button", { name: "Add Event" }).click();
    await page.getByLabel("Event name").fill("Cocktail Night");
    await page.getByLabel("Venue").fill("Sky Lounge");
    await page.getByRole("button", { name: "Add Event", exact: true }).last().click();
    await expect(page.getByText("Cocktail Night")).toBeVisible();
    await expect(page.getByText(/Sky Lounge/)).toBeVisible();

    // Edit
    await page.getByRole("button", { name: "Edit Cocktail Night" }).click();
    await page.getByLabel("Event name").fill("Cocktail Evening");
    await page.getByRole("button", { name: "Save" }).click();
    await expect(page.getByText("Cocktail Evening")).toBeVisible();

    // Toggle active
    const toggle = page.getByRole("switch", { name: "Cocktail Evening active" });
    await expect(toggle).toBeChecked();
    await toggle.click();
    await expect(toggle).not.toBeChecked();

    // Reorder: move it up one slot, survives reload
    const reorderSaved = page.waitForResponse((r) => r.request().method() === "POST");
    await page.getByRole("button", { name: "Move Cocktail Evening up" }).click();
    await reorderSaved;
    await page.reload();
    const names = await page.locator("li p.font-semibold").allTextContents();
    expect(names.indexOf("Cocktail Evening")).toBe(3);

    // Delete
    await page.getByRole("button", { name: "Delete Cocktail Evening" }).click();
    await expect(page.getByText("Cocktail Evening")).not.toBeVisible();
  });

  test("empty state appears when all events are deleted", async ({ page }) => {
    const slug = await signupAndCreateWedding(page, "Empty");
    await page.goto(`/w/${slug}/events`);
    for (const name of ["Haldi", "Mehendi/Sangeet", "Wedding", "Reception"]) {
      await page.getByRole("button", { name: `Delete ${name}` }).click();
    }
    await expect(page.getByText("Add your wedding celebrations")).toBeVisible();
  });
});
