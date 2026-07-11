import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fakeWhatsAppOutbox, whatsappService } from "./whatsapp.service";
import { buildInviteTemplate, inviteTemplatePreview } from "./whatsapp-templates";
import { WhatsAppDeliveryError } from "./errors";

describe("buildInviteTemplate (INV-070)", () => {
  it("maps couple and url to body parameters in order", () => {
    const t = buildInviteTemplate({
      coupleNames: "Priya & Rahul",
      inviteUrl: "https://invitee.app/i/tok",
    });
    expect(t.name).toBe("invitee_wedding_invite");
    expect(t.components[0].parameters.map((p) => p.text)).toEqual([
      "Priya & Rahul",
      "https://invitee.app/i/tok",
    ]);
  });

  it("normalizes whitespace/newlines Meta would reject", () => {
    const t = buildInviteTemplate({
      coupleNames: "  Priya \n & Rahul  ",
      inviteUrl: " https://x.y/i/t ",
    });
    expect(t.components[0].parameters[0].text).toBe("Priya & Rahul");
    expect(t.components[0].parameters[1].text).toBe("https://x.y/i/t");
  });

  it("preview substitutes the couple and placeholder link", () => {
    expect(inviteTemplatePreview("Priya & Rahul")).toContain("Priya & Rahul's wedding");
  });
});

describe("whatsappService.sendTemplateMessage — fake provider", () => {
  beforeEach(() => {
    vi.stubEnv("WHATSAPP_PROVIDER", "fake");
    fakeWhatsAppOutbox.length = 0;
  });
  afterEach(() => vi.unstubAllEnvs());

  it("records the send with a deterministic wamid", async () => {
    const result = await whatsappService.sendTemplateMessage({
      phoneNumberId: "pn-1",
      accessToken: "tok",
      to: "+91 98765 43210",
      coupleNames: "Priya & Rahul",
      inviteUrl: "https://invitee.app/i/abc",
    });
    expect(result.wamid).toBe("wamid.fake.919876543210");
    expect(fakeWhatsAppOutbox).toHaveLength(1);
    expect(fakeWhatsAppOutbox[0].template.components[0].parameters[1].text).toBe(
      "https://invitee.app/i/abc"
    );
  });

  it("exchangeSignupCode returns a fake connection", async () => {
    const conn = await whatsappService.exchangeSignupCode("dev-code");
    expect(conn.phoneNumberId).toBe("fake-phone-number-id");
    expect(conn.accessToken).toContain("dev-code");
  });
});

describe("whatsappService.sendTemplateMessage — Graph provider", () => {
  beforeEach(() => vi.stubEnv("WHATSAPP_PROVIDER", "real"));
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  const params = {
    phoneNumberId: "pn-9",
    accessToken: "real-token",
    to: "+919876543210",
    coupleNames: "A & B",
    inviteUrl: "https://x/i/t",
  };

  it("posts the template payload and returns the wamid", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ messages: [{ id: "wamid.real.1" }] }), {
        status: 200,
      })
    );
    const result = await whatsappService.sendTemplateMessage(params);
    expect(result.wamid).toBe("wamid.real.1");

    const [url, init] = fetchMock.mock.calls[0];
    expect(String(url)).toContain("/pn-9/messages");
    const body = JSON.parse(String(init?.body));
    expect(body.messaging_product).toBe("whatsapp");
    expect(body.to).toBe("919876543210");
    expect(body.template.name).toBe("invitee_wedding_invite");
  });

  it.each([
    [190, "token_expired"],
    [130429, "rate_limited"],
    [131026, "unregistered_recipient"],
    [99999, "unknown"],
  ])("maps Graph error code %s to %s", async (graphCode, expected) => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ error: { code: graphCode, message: "boom" } }), {
        status: 400,
      })
    );
    const error = await whatsappService.sendTemplateMessage(params).catch((e) => e);
    expect(error).toBeInstanceOf(WhatsAppDeliveryError);
    expect(error.code).toBe(expected);
  });
});
