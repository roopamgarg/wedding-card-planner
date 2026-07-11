import { expect, test } from "@playwright/test";
import { signupAndCreateWedding } from "./helpers";

// Epic 15 journey (fake Cloud API provider): connect business channel →
// automated send (no manual handoff) → simulated status webhooks progress
// the board to Opened.
test.describe("automated WhatsApp (Cloud API, fake provider)", () => {
  test("connect, send, webhook-driven board progression", async ({ page }) => {
    const slug = await signupAndCreateWedding(page, "Waauto");

    // Connect WhatsApp Business (dev-fake exchange)
    await page.goto(`/w/${slug}/settings/channels`);
    const card = page.getByTestId("channel-card-whatsapp");
    await card.getByTestId("connect-wa-business").click();
    await expect(card.getByText("Business · automated")).toBeVisible();
    await expect(card.getByText("Verified")).toBeVisible();

    // Guest with a phone + an invitation
    await page.goto(`/w/${slug}/guests`);
    await page.getByRole("button", { name: "New Guest" }).first().click();
    await page.getByLabel("Guest name").fill("Auto Guest");
    await page.getByLabel("Guest phone").fill("+91 98111 22333");
    await page.getByRole("button", { name: "Add Guest" }).click();
    await expect(page.getByText("Auto Guest")).toBeVisible();

    await page.goto(`/w/${slug}/studio`);
    await page.getByRole("button", { name: "Use this template" }).first().click();
    await expect(page).toHaveURL(/\/studio\/[a-z0-9]+/);

    // Send — template note instead of free text, no manual handoff step
    await page.goto(`/w/${slug}/share`);
    await page.getByTestId("send-invites").click();
    await page.getByRole("checkbox", { name: /Select all/ }).check();
    await page.getByRole("button", { name: "Next", exact: true }).click();
    await page.getByRole("button", { name: "Next", exact: true }).click();

    await expect(page.getByTestId("template-note")).toContainText(
      "approved WhatsApp template"
    );
    await page.getByRole("button", { name: /Send 1 invite/ }).click();

    const result = page.getByTestId("send-result");
    await expect(result).toContainText("1 invitation sent");
    await expect(result.getByRole("link", { name: "Open chat" })).not.toBeVisible();
    await page.getByRole("button", { name: "Done" }).click();

    // Board shows Sent (automated path)
    const board = page.getByTestId("delivery-board");
    await expect(board.getByText("Auto Guest")).toBeVisible();
    await expect(board.getByText("Sent", { exact: true })).toBeVisible();

    // Simulate Meta status webhooks — the fake provider derives the wamid
    // from the recipient number.
    const wamid = "wamid.fake.919811122333";
    for (const status of ["delivered", "read"]) {
      const response = await page.request.post("/api/webhooks/whatsapp", {
        data: {
          entry: [
            { changes: [{ value: { statuses: [{ id: wamid, status }] } }] },
          ],
        },
      });
      expect(response.ok()).toBeTruthy();
    }

    await page.reload();
    await expect(
      page.getByTestId("delivery-board").getByText("Opened")
    ).toBeVisible();
  });

  test("webhook GET handshake echoes the challenge with the right token", async ({
    request,
  }) => {
    const good = await request.get(
      "/api/webhooks/whatsapp?hub.mode=subscribe&hub.verify_token=dev-verify-token&hub.challenge=echo-me"
    );
    expect(good.status()).toBe(200);
    expect(await good.text()).toBe("echo-me");

    const bad = await request.get(
      "/api/webhooks/whatsapp?hub.mode=subscribe&hub.verify_token=wrong&hub.challenge=x"
    );
    expect(bad.status()).toBe(403);
  });
});
