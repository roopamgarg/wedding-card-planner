import { beforeEach, describe, expect, it } from "vitest";
import { whatsappService } from "./whatsapp.service";
import { smsService } from "./sms.service";
import { normalizePhone } from "./phone";
import { ServiceError } from "./errors";
import { emailService, fakeEmailOutbox } from "./email.service";

process.env.EMAIL_PROVIDER = "fake";

describe("normalizePhone", () => {
  it("strips spaces/dashes and adds +", () => {
    expect(normalizePhone("91 98765-43210")).toBe("+919876543210");
    expect(normalizePhone("+91 98765 43210")).toBe("+919876543210");
  });

  it("rejects non-phone input", () => {
    expect(() => normalizePhone("not-a-phone")).toThrow(ServiceError);
    expect(() => normalizePhone("123")).toThrow(ServiceError);
  });
});

describe("whatsappService.buildInviteLink", () => {
  it("builds a wa.me URL with encoded message", () => {
    const url = whatsappService.buildInviteLink({
      phone: "+91 98765 43210",
      message: "You're invited! https://invitee.app/i/tok",
    });
    expect(url).toBe(
      "https://wa.me/919876543210?text=You're%20invited!%20https%3A%2F%2Finvitee.app%2Fi%2Ftok"
    );
  });
});

describe("smsService.buildSmsLink", () => {
  it("builds an sms: URI with encoded body", () => {
    const url = smsService.buildSmsLink({
      phone: "919876543210",
      body: "Join us & RSVP",
    });
    expect(url).toBe("sms:+919876543210?body=Join%20us%20%26%20RSVP");
  });
});

describe("emailService (fake provider)", () => {
  beforeEach(() => {
    fakeEmailOutbox.length = 0;
  });

  it("sendInvite maps domain params to a branded email", async () => {
    const result = await emailService.sendInvite({
      to: "guest@example.com",
      replyTo: "couple@example.com",
      inviteUrl: "https://invitee.app/i/tok123",
      coupleNames: "Priya & Rahul",
    });
    expect(result.id).toMatch(/^fake-/);
    expect(fakeEmailOutbox).toHaveLength(1);
    expect(fakeEmailOutbox[0].to).toBe("guest@example.com");
    expect(fakeEmailOutbox[0].replyTo).toBe("couple@example.com");
    expect(fakeEmailOutbox[0].subject).toContain("Priya & Rahul");
    expect(fakeEmailOutbox[0].html).toContain("https://invitee.app/i/tok123");
  });

  it("sendVerification includes the code", async () => {
    await emailService.sendVerification({ to: "me@example.com", code: "482913" });
    expect(fakeEmailOutbox[0].html).toContain("482913");
  });
});
