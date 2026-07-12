import { expect, test } from "@playwright/test";
import { signupAndCreateWedding } from "./helpers";

// Epic 9 journey: share gate → link + OTP verify → share unlocked.
test.describe("channel linking", () => {
  test("share is gated, linking + verifying a channel unlocks it", async ({
    page,
  }) => {
    const slug = await signupAndCreateWedding(page, "Channels");

    // Gate: no verified channels yet
    await page.goto(`/w/${slug}/share`);
    await expect(page.getByText("Link a channel to start sending")).toBeVisible();
    await expect(page.getByTestId("send-invites")).toBeDisabled();

    // Follow the gate CTA to settings
    await page.getByRole("link", { name: /Link a channel/ }).click();
    await expect(page).toHaveURL(new RegExp(`/w/${slug}/settings/channels`));

    // Link an SMS channel — dev builds echo the OTP so the flow is drivable
    const card = page.getByTestId("channel-card-sms");
    await card.getByLabel("Direct message (SMS) value").fill("+91 98765 43210");
    await card.getByRole("button", { name: "Link" }).click();

    const devCode = await card.getByTestId("dev-code-sms").textContent();
    const code = devCode!.replace(/\D/g, "");
    await card.getByLabel("Direct message (SMS) verification code").fill(code);
    await card.getByRole("button", { name: "Verify" }).click();
    await expect(card.getByText("Verified")).toBeVisible();

    // Share hub is now unlocked
    await page.goto(`/w/${slug}/share`);
    await expect(page.getByTestId("send-invites")).toBeEnabled();
    await expect(page.getByText(/\+919876543210/)).toBeVisible();
  });

  test("wrong code shows attempts remaining and resend recovers", async ({
    page,
  }) => {
    const slug = await signupAndCreateWedding(page, "Otp");
    await page.goto(`/w/${slug}/settings/channels`);

    const card = page.getByTestId("channel-card-whatsapp");
    await card.getByLabel("WhatsApp value").fill("+91 91234 56789");
    await card.getByRole("button", { name: "Link" }).click();
    await expect(card.getByTestId("dev-code-whatsapp")).toBeVisible();

    await card.getByLabel("WhatsApp verification code").fill("000000");
    await card.getByRole("button", { name: "Verify" }).click();
    await expect(card.getByText(/didn't match — 4 attempts/)).toBeVisible();

    // Resend issues a fresh code; wait for it to replace the old one
    // (resend also clears the code input when it resolves).
    const oldCode = (await card.getByTestId("dev-code-whatsapp").textContent())!;
    await card.getByRole("button", { name: "Resend code" }).click();
    await expect(card.getByTestId("dev-code-whatsapp")).not.toHaveText(oldCode);
    await expect(card.getByLabel("WhatsApp verification code")).toHaveValue("");

    const fresh = (await card.getByTestId("dev-code-whatsapp").textContent())!.replace(
      /\D/g,
      ""
    );
    await card.getByLabel("WhatsApp verification code").fill(fresh);
    await card.getByRole("button", { name: "Verify" }).click();
    await expect(card.getByText("Verified")).toBeVisible();
  });

  test("last verified channel cannot be disconnected", async ({ page }) => {
    const slug = await signupAndCreateWedding(page, "Unlink");
    await page.goto(`/w/${slug}/settings/channels`);

    const card = page.getByTestId("channel-card-sms");
    await card.getByLabel("Direct message (SMS) value").fill("+91 98000 00000");
    await card.getByRole("button", { name: "Link" }).click();
    const code = (await card.getByTestId("dev-code-sms").textContent())!.replace(/\D/g, "");
    await card.getByLabel("Direct message (SMS) verification code").fill(code);
    await card.getByRole("button", { name: "Verify" }).click();
    await expect(card.getByText("Verified")).toBeVisible();

    await card.getByRole("button", { name: "Disconnect" }).click();
    await page.getByRole("button", { name: "Disconnect", exact: true }).last().click();
    await expect(card.getByText(/only sending channel/)).toBeVisible();
  });
});
