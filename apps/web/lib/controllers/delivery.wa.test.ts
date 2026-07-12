import { beforeEach, describe, expect, it, vi } from "vitest";
import { DeliveryController } from "./delivery.controller";
import { DeliveryRepository } from "@/lib/models/repositories/delivery.repository";
import { GuestRepository } from "@/lib/models/repositories/guest.repository";
import { InvitationRepository } from "@/lib/models/repositories/invitation.repository";
import { ChannelRepository } from "@/lib/models/repositories/channel.repository";
import { whatsappService } from "@/lib/services/whatsapp.service";
import { encryptToken } from "@/lib/services/token-crypto";
import { WhatsAppDeliveryError } from "@/lib/services/errors";
import { requireWeddingAccess } from "@/lib/auth/require-wedding-access";

vi.mock("@/lib/models/repositories/delivery.repository", () => ({
  DeliveryRepository: {
    listByWedding: vi.fn(),
    create: vi.fn(),
    findForWedding: vi.fn(),
    findByProviderMessageId: vi.fn(),
    setStatus: vi.fn(),
  },
}));
vi.mock("@/lib/models/repositories/guest.repository", () => ({
  GuestRepository: { listByWedding: vi.fn() },
}));
vi.mock("@/lib/models/repositories/invitation.repository", () => ({
  InvitationRepository: { findById: vi.fn() },
}));
vi.mock("@/lib/models/repositories/channel.repository", () => ({
  ChannelRepository: {
    findForUser: vi.fn(),
    findWhatsAppConnection: vi.fn(),
    markUnverified: vi.fn(),
  },
}));
vi.mock("@/lib/models/repositories/activity.repository", () => ({
  ActivityRepository: { create: vi.fn() },
}));
vi.mock("@/lib/services/whatsapp.service", () => ({
  whatsappService: {
    sendTemplateMessage: vi.fn(async () => ({ wamid: "wamid.x.1" })),
    buildInviteLink: vi.fn(() => "https://wa.me/123?text=x"),
  },
}));
vi.mock("@/lib/services/email.service", () => ({
  emailService: { sendInvite: vi.fn() },
}));
vi.mock("@/lib/auth/require-wedding-access", () => ({
  requireWeddingAccess: vi.fn(),
}));

const deliveries = vi.mocked(DeliveryRepository);
const channels = vi.mocked(ChannelRepository);
const wa = vi.mocked(whatsappService);
const access = vi.mocked(requireWeddingAccess);

const businessChannel = {
  id: "ch-wa",
  type: "WHATSAPP" as const,
  value: "+91 90000 00000",
  verified: true,
  businessConnected: true,
};

const input = {
  invitationId: "inv-1",
  guestIds: ["g1"],
  channelId: "ch-wa",
  message: "ignored for templates",
};

describe("automated WhatsApp sends (INV-071)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    access.mockResolvedValue({ weddingId: "wed-1", role: "OWNER" });
    channels.findForUser.mockResolvedValue(businessChannel);
    channels.findWhatsAppConnection.mockResolvedValue({
      phoneNumberId: "pn-1",
      encryptedToken: encryptToken("business-token"),
    });
    vi.mocked(InvitationRepository.findById).mockResolvedValue({
      id: "inv-1",
      templateId: "t1",
      status: "DRAFT",
      content: { partner1: "Priya", partner2: "Rahul" },
      updatedAt: new Date(),
    });
    vi.mocked(GuestRepository.listByWedding).mockResolvedValue([
      { id: "g1", name: "Asha", phone: "+919876543210", email: null, circleId: null, circleName: null, eventIds: [] },
    ]);
    deliveries.create.mockResolvedValue({
      id: "d1",
      guestId: "g1",
      guestName: "Asha",
      channel: "WHATSAPP",
      status: "queued",
      token: "tok",
      sentAt: null,
      deliveredAt: null,
      openedAt: null,
    });
  });

  it("sends the template with the decrypted token and stores the wamid", async () => {
    const result = await DeliveryController.sendInvites("u1", "s", input);
    expect(result.sent).toBe(1);
    expect(result.links).toHaveLength(0); // no manual handoff
    expect(wa.sendTemplateMessage).toHaveBeenCalledWith(
      expect.objectContaining({
        phoneNumberId: "pn-1",
        accessToken: "business-token",
        coupleNames: "Priya & Rahul",
      })
    );
    expect(deliveries.create).toHaveBeenCalledWith(
      expect.objectContaining({ status: "queued" })
    );
    expect(deliveries.setStatus).toHaveBeenCalledWith(
      "d1",
      "sent",
      expect.objectContaining({ providerMessageId: "wamid.x.1" })
    );
  });

  it("token expiry marks the delivery failed and unverifies the channel", async () => {
    wa.sendTemplateMessage.mockRejectedValueOnce(
      new WhatsAppDeliveryError("expired", "token_expired")
    );
    const result = await DeliveryController.sendInvites("u1", "s", input);
    expect(result.sent).toBe(0);
    expect(deliveries.setStatus).toHaveBeenCalledWith("d1", "failed");
    expect(channels.markUnverified).toHaveBeenCalledWith("ch-wa");
  });

  it("other send failures do not unverify the channel", async () => {
    wa.sendTemplateMessage.mockRejectedValueOnce(
      new WhatsAppDeliveryError("throttle", "rate_limited")
    );
    await DeliveryController.sendInvites("u1", "s", input);
    expect(channels.markUnverified).not.toHaveBeenCalled();
  });
});

describe("handleProviderEvent — WhatsApp statuses", () => {
  beforeEach(() => vi.clearAllMocks());

  it("progresses queued→sent→delivered→opened and stamps correctly", async () => {
    deliveries.findByProviderMessageId.mockResolvedValue({
      id: "d1",
      status: "sent",
      channel: "WHATSAPP",
    });
    await DeliveryController.handleProviderEvent("wamid.x.1", "delivered");
    expect(deliveries.setStatus).toHaveBeenCalledWith(
      "d1",
      "delivered",
      expect.objectContaining({ deliveredAt: expect.any(Date) })
    );

    deliveries.setStatus.mockClear();
    deliveries.findByProviderMessageId.mockResolvedValue({
      id: "d1",
      status: "delivered",
      channel: "WHATSAPP",
    });
    await DeliveryController.handleProviderEvent("wamid.x.1", "opened");
    expect(deliveries.setStatus).toHaveBeenCalledWith(
      "d1",
      "opened",
      expect.objectContaining({ openedAt: expect.any(Date) })
    );
  });

  it("ignores out-of-order sent after delivered", async () => {
    deliveries.findByProviderMessageId.mockResolvedValue({
      id: "d1",
      status: "delivered",
      channel: "WHATSAPP",
    });
    expect(await DeliveryController.handleProviderEvent("wamid.x.1", "sent")).toBe(true);
    expect(deliveries.setStatus).not.toHaveBeenCalled();
  });
});
