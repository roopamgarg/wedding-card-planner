import { expect, test, type Page } from "@playwright/test";
import { signupAndCreateWedding } from "./helpers";

async function setupAndSend(page: Page, prefix: string) {
  const slug = await signupAndCreateWedding(page, prefix);

  // Link SMS channel
  await page.goto(`/w/${slug}/settings/channels`);
  const card = page.getByTestId("channel-card-sms");
  await card.getByLabel("Direct message (SMS) value").fill("+91 98765 00002");
  await card.getByRole("button", { name: "Link" }).click();
  const code = (await card.getByTestId("dev-code-sms").textContent())!.replace(/\D/g, "");
  await card.getByLabel("Direct message (SMS) verification code").fill(code);
  await card.getByRole("button", { name: "Verify" }).click();
  await expect(card.getByText("Verified")).toBeVisible();

  // Add a guest with a phone and grant access to Haldi + Wedding
  await page.goto(`/w/${slug}/guests`);
  await page.getByRole("button", { name: "New Guest" }).first().click();
  await page.getByLabel("Guest name").fill("Golden Guest");
  await page.getByLabel("Guest phone").fill("+919876543210");
  await page.getByRole("button", { name: "Add Guest" }).click();
  await expect(page.getByText("Golden Guest")).toBeVisible();

  await page.goto(`/w/${slug}/guests/matrix`);
  for (const event of ["Haldi", "Wedding"]) {
    const saved = page.waitForResponse((r) => r.request().method() === "POST");
    await page
      .getByTestId("access-matrix")
      .getByLabel(`Golden Guest invited to ${event}`)
      .click();
    await saved;
  }

  // Create invitation and send
  await page.goto(`/w/${slug}/studio`);
  await page.getByRole("button", { name: "Use this template" }).first().click();
  await expect(page).toHaveURL(/\/studio\/[a-z0-9]+/);

  await page.goto(`/w/${slug}/share`);
  await page.getByTestId("send-invites").click();
  await page.getByRole("checkbox", { name: /Select all/ }).check();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByRole("button", { name: /Send 1 invite/ }).click();

  const href = await page
    .getByTestId("send-result")
    .getByRole("link", { name: "Open chat" })
    .getAttribute("href");
  await page.getByRole("button", { name: "Done" }).click();

  // Extract the invite token from the sms: deep-link body
  const token = decodeURIComponent(href!).match(/\/i\/([A-Za-z0-9_-]+)/)![1];
  return { slug, token };
}

// Epic 11 journey — completes the golden path:
// signup → share → guest opens → RSVPs → admin sees it.
test.describe("public guest journey", () => {
  test("open invite, RSVP, and see it on the admin dashboard", async ({
    page,
    browser,
  }) => {
    const { slug, token } = await setupAndSend(page, "Golden");

    // Guest opens the invite in a clean, unauthenticated browser context
    const guestContext = await browser.newContext();
    const guest = await guestContext.newPage();

    await guest.goto(`/i/${token}`);
    await expect(guest.getByTestId("invite-card")).toContainText(/Golden\d+/);
    await guest.getByRole("link", { name: /RSVP now/ }).click();
    await expect(guest).toHaveURL(new RegExp(`/rsvp/${token}`));

    // Per-event responses limited to accessible events
    await expect(guest.getByText("Will you join us, Golden Guest?")).toBeVisible();
    await guest
      .getByRole("radiogroup", { name: "RSVP for Haldi" })
      .getByRole("radio", { name: "Joyfully accept" })
      .check();
    await guest
      .getByRole("radiogroup", { name: "RSVP for Wedding" })
      .getByRole("radio", { name: "Regretfully decline" })
      .check();
    await guest.getByLabel("Guests attending").fill("2");
    await guest.getByLabel("Dietary needs").fill("vegetarian");
    await guest.getByRole("button", { name: "Send RSVP" }).click();
    await expect(guest.getByText("Thank you!")).toBeVisible();

    // Editing the response works (idempotent update, not a duplicate).
    // Wait out the anti-abuse submit throttle first.
    await guest.waitForTimeout(2100);
    await guest.getByRole("button", { name: "Change my response" }).click();
    await guest
      .getByRole("radiogroup", { name: "RSVP for Wedding" })
      .getByRole("radio", { name: "Joyfully accept" })
      .check();
    await guest.getByRole("button", { name: "Send RSVP" }).click();
    await expect(guest.getByText("Thank you!")).toBeVisible();
    await guestContext.close();

    // Couple's board shows Opened
    await page.goto(`/w/${slug}/share`);
    await expect(
      page.getByTestId("delivery-board").getByText("Opened")
    ).toBeVisible();

    // Admin RSVP dashboard aggregates the response
    await page.goto(`/w/${slug}/rsvp`);
    await expect(page.getByText("Golden Guest").first()).toBeVisible();
    await expect(page.getByText("vegetarian").first()).toBeVisible();
    const acceptedTags = page.getByText("Accepted", { exact: true });
    await expect(acceptedTags.first()).toBeVisible();
  });

  test("invalid token 404s on both public pages", async ({ page }) => {
    const inviteRes = await page.goto("/i/not-a-real-token");
    expect(inviteRes?.status()).toBe(404);
    const rsvpRes = await page.goto("/rsvp/not-a-real-token");
    expect(rsvpRes?.status()).toBe(404);
  });
});
