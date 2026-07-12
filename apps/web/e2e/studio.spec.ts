import { expect, test } from "@playwright/test";
import { signupAndCreateWedding } from "./helpers";

// Epic 7 journey: pick template → editor → edit → auto-save → reload → persisted.
test.describe("invitation studio", () => {
  test("template selection creates a pre-filled draft", async ({ page }) => {
    const slug = await signupAndCreateWedding(page, "Studio");
    await page.goto(`/w/${slug}/studio`);

    await expect(page.getByText("Wedding Theme")).toBeVisible();
    await expect(page.getByText("Sangeet Theme")).toBeVisible();

    await page
      .locator("div")
      .filter({ hasText: /^Wedding Theme/ })
      .getByRole("button", { name: "Use this template" })
      .click();

    await expect(page).toHaveURL(new RegExp(`/w/${slug}/studio/[a-z0-9]+`));
    // Draft pre-filled from the wedding couple names
    await expect(page.getByTestId("invite-card")).toContainText(/Studio\d+/);
    await expect(page.getByTestId("invite-card")).toContainText("Partner");
  });

  test("edits update the preview live and auto-save persists", async ({ page }) => {
    const slug = await signupAndCreateWedding(page, "Editor");
    await page.goto(`/w/${slug}/studio`);
    await page.getByRole("button", { name: "Use this template" }).first().click();
    await expect(page).toHaveURL(new RegExp(`/studio/[a-z0-9]+`));

    await page.getByLabel("Venue").fill("The Grand Heritage Palace");
    await expect(page.getByTestId("invite-card")).toContainText(
      "The Grand Heritage Palace"
    );

    await page.getByLabel("Personal message").fill("Join us as we begin our forever.");
    await expect(page.getByTestId("save-indicator")).toHaveText("Saved", {
      timeout: 5000,
    });

    await page.reload();
    await expect(page.getByTestId("invite-card")).toContainText(
      "The Grand Heritage Palace"
    );
    await expect(page.getByTestId("invite-card")).toContainText(
      "Join us as we begin our forever."
    );

    // The draft also appears on the gallery page
    await page.goto(`/w/${slug}/studio`);
    await expect(page.getByText(/Your invitations/)).toBeVisible();
    await expect(page.getByRole("button", { name: "Edit" })).toBeVisible();
  });
});
