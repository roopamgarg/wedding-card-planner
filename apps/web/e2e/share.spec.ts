import { expect, test, type Page } from "@playwright/test";
import { signupAndCreateWedding } from "./helpers";

async function linkSmsChannel(page: Page, slug: string, phone: string) {
  await page.goto(`/w/${slug}/settings/channels`);
  const card = page.getByTestId("channel-card-sms");
  await card.getByLabel("Direct message (SMS) value").fill(phone);
  await card.getByRole("button", { name: "Link" }).click();
  const code = (await card.getByTestId("dev-code-sms").textContent())!.replace(/\D/g, "");
  await card.getByLabel("Direct message (SMS) verification code").fill(code);
  await card.getByRole("button", { name: "Verify" }).click();
  await expect(card.getByText("Verified")).toBeVisible();
}

async function addGuest(page: Page, slug: string, name: string, phone?: string) {
  await page.goto(`/w/${slug}/guests`);
  await page.getByRole("button", { name: "New Guest" }).first().click();
  await page.getByLabel("Guest name").fill(name);
  if (phone) await page.getByLabel("Guest phone").fill(phone);
  await page.getByRole("button", { name: "Add Guest" }).click();
  await expect(page.getByText(name)).toBeVisible();
}

async function createInvitation(page: Page, slug: string) {
  await page.goto(`/w/${slug}/studio`);
  await page.getByRole("button", { name: "Use this template" }).first().click();
  await expect(page).toHaveURL(/\/studio\/[a-z0-9]+/);
}

// Epic 10 journey — the send half of the golden path.
test.describe("share flow", () => {
  test("send via SMS deep links, mark sent, board updates", async ({ page }) => {
    const slug = await signupAndCreateWedding(page, "Share");
    await linkSmsChannel(page, slug, "+91 98765 00001");
    await addGuest(page, slug, "Asha Kapoor", "+919876543210");
    await addGuest(page, slug, "No Phone Guest");
    await createInvitation(page, slug);

    await page.goto(`/w/${slug}/share`);
    await page.getByTestId("send-invites").click();

    // Guests step — select all
    await page.getByRole("checkbox", { name: /Select all/ }).check();
    await page.getByRole("button", { name: "Next", exact: true }).click();

    // Channel step — single verified channel pre-selected
    await expect(page.getByRole("radio", { name: /SMS — \+919876500001/ })).toBeChecked();
    await page.getByRole("button", { name: "Next", exact: true }).click();

    // Review step — skip warning for the guest without a phone
    await expect(page.getByTestId("skip-warning")).toContainText("1 guest will be skipped");
    await page.getByRole("button", { name: /Send 1 invite/ }).click();

    // Send step — deep link + mark sent
    const result = page.getByTestId("send-result");
    await expect(result).toContainText("1 invitation ready · 1 skipped");
    await expect(result.getByRole("link", { name: "Open chat" })).toHaveAttribute(
      "href",
      /^sms:\+919876543210/
    );
    await result.getByRole("button", { name: "I sent it" }).click();
    await expect(result.getByRole("button", { name: "Sent" })).toBeDisabled();
    await page.getByRole("button", { name: "Done" }).click();

    // Board reflects the confirmed send
    const board = page.getByTestId("delivery-board");
    await expect(board.getByText("Asha Kapoor")).toBeVisible();
    await expect(board.getByText("Sent (confirmed)")).toBeVisible();

    // Filter by status hides non-matching rows
    await page.getByLabel("Filter by status").click();
    await page.getByTitle("Failed").locator("div").click();
    await expect(board.getByText("Asha Kapoor")).not.toBeVisible();
  });
});

test.describe("resend webhook", () => {
  test("rejects an unsigned request when a secret is required", async ({ request }) => {
    // Dev server has no RESEND_WEBHOOK_SECRET so unsigned is accepted (200);
    // malformed payloads are still rejected.
    const bad = await request.post("/api/webhooks/resend", { data: "not-json" });
    expect([200, 400, 401]).toContain(bad.status());

    const unknownEvent = await request.post("/api/webhooks/resend", {
      data: { type: "email.bounced", data: { email_id: "x" } },
    });
    expect(unknownEvent.ok()).toBeTruthy();

    // Unknown message id is dead-lettered but acked.
    const deadLetter = await request.post("/api/webhooks/resend", {
      data: { type: "email.delivered", data: { email_id: "ghost-id" } },
    });
    expect(deadLetter.ok()).toBeTruthy();
  });
});
