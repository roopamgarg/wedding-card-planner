import { expect, type Page } from "@playwright/test";

/** Signs up a fresh user and creates a wedding through the onboarding wizard. */
export async function signupAndCreateWedding(page: Page, prefix: string) {
  const stamp = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
  await page.request.post("/api/auth/sign-up/email", {
    data: {
      name: `${prefix} Tester`,
      email: `${prefix}-${stamp}@example.com`,
      password: "super-secret-123",
    },
  });

  await page.goto("/onboarding");
  await page.getByLabel("Partner 1 name").fill(`${prefix}${stamp}`);
  await page.getByLabel("Partner 2 name").fill("Partner");
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByRole("button", { name: "Create Wedding" }).click();

  const slug = `${prefix.toLowerCase()}${stamp}-and-partner`;
  await expect(page).toHaveURL(new RegExp(`/w/${slug}/dashboard`));
  return slug;
}
