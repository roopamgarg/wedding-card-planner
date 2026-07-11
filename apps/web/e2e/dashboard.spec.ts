import { expect, test } from "@playwright/test";
import { signupAndCreateWedding } from "./helpers";

// Epic 12 journey: wayfinding → empty state → todos → stats/activity.
test.describe("dashboard command center", () => {
  test("empty state with wayfinding guides to guests", async ({ page }) => {
    const slug = await signupAndCreateWedding(page, "Dash");
    await page.goto(`/w/${slug}/dashboard`);

    // Wayfinding shows the next step (guests first)
    const progress = page.getByTestId("setup-progress");
    await expect(progress).toBeVisible();
    await expect(progress.getByText(/Next step:/)).toBeVisible();
    await expect(
      progress.getByRole("link", { name: /Add guests/ }).first()
    ).toHaveAttribute("href", `/w/${slug}/guests`);

    // Empty-state CTA
    await expect(page.getByText("Let's plan your celebration")).toBeVisible();
    await page.getByRole("button", { name: "Add your first guests" }).click();
    await expect(page).toHaveURL(new RegExp(`/w/${slug}/guests`));
  });

  test("todos: add, check off (visually distinct), delete", async ({ page }) => {
    const slug = await signupAndCreateWedding(page, "Todo");

    // Add a guest so the dashboard shows the active layout with widgets
    await page.goto(`/w/${slug}/guests`);
    await page.getByRole("button", { name: "New Guest" }).first().click();
    await page.getByLabel("Guest name").fill("Widget Guest");
    await page.getByRole("button", { name: "Add Guest" }).click();
    await expect(page.getByText("Widget Guest")).toBeVisible();

    await page.goto(`/w/${slug}/dashboard`);
    const todoList = page.getByTestId("todo-list");

    // Retry the fill until hydration lets the controlled input keep the value.
    await expect(async () => {
      await todoList.getByLabel("New todo").fill("Finalize seating chart");
      await expect(todoList.getByRole("button", { name: "Add" })).toBeEnabled({
        timeout: 500,
      });
    }).toPass();
    await todoList.getByRole("button", { name: "Add" }).click();
    await expect(todoList.getByText("Finalize seating chart")).toBeVisible();

    // Check off — struck through
    await todoList.getByLabel(/Mark Finalize seating chart done/).click();
    await expect(todoList.getByText("Finalize seating chart")).toHaveClass(
      /line-through/
    );

    await todoList.getByLabel("Delete Finalize seating chart").click();
    await expect(todoList.getByText("Finalize seating chart")).not.toBeVisible();
  });

  test("stats and activity reflect real actions", async ({ page }) => {
    const slug = await signupAndCreateWedding(page, "Stats");

    await page.goto(`/w/${slug}/guests`);
    await page.getByRole("button", { name: "New Guest" }).first().click();
    await page.getByLabel("Guest name").fill("Stat Guest");
    await page.getByRole("button", { name: "Add Guest" }).click();
    await expect(page.getByText("Stat Guest")).toBeVisible();

    await page.goto(`/w/${slug}/dashboard`);
    const stats = page.getByTestId("stats");
    await expect(stats.getByText("Guests")).toBeVisible();
    await expect(
      stats.locator(".ant-statistic", { hasText: "Guests" }).getByText("1", { exact: true })
    ).toBeVisible();

    // Activity feed contains the wedding creation + guest add
    await expect(page.getByText(/Stat Guest added to the guest list/)).toBeVisible();
    await expect(page.getByText(/wedding was created/)).toBeVisible();
  });
});
