import { beforeEach, describe, expect, it, vi } from "vitest";
import { canTransition, DeliveryController } from "./delivery.controller";
import { DeliveryRepository } from "@/lib/models/repositories/delivery.repository";
import { GuestRepository } from "@/lib/models/repositories/guest.repository";
import { InvitationRepository } from "@/lib/models/repositories/invitation.repository";
import { ChannelRepository } from "@/lib/models/repositories/channel.repository";
import { emailService } from "@/lib/services/email.service";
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
  ChannelRepository: { findForUser: vi.fn() },
}));
vi.mock("@/lib/models/repositories/activity.repository", () => ({
  ActivityRepository: { create: vi.fn() },
}));
vi.mock("@/lib/services/email.service", () => ({
  emailService: { sendInvite: vi.fn(async () => ({ id: "resend-123" })) },
}));
vi.mock("@/lib/auth/require-wedding-access", () => ({
  requireWeddingAccess: vi.fn(),
}));

const deliveries = vi.mocked(DeliveryRepository);
const guests = vi.mocked(GuestRepository);
const invitations = vi.mocked(InvitationRepository);
const channels = vi.mocked(ChannelRepository);
const email = vi.mocked(emailService);
const access = vi.mocked(requireWeddingAccess);

const emailChannel = { id: "ch-1", type: "EMAIL" as const, value: "me@x.com", verified: true };
const waChannel = { id: "ch-2", type: "WHATSAPP" as const, value: "+911111111111", verified: true };

const guestList = [
  { id: "g1", name: "Asha", phone: "+919876543210", email: "asha@x.com", circleId: null, circleName: null, eventIds: [] },
  { id: "g2", name: "Raj", phone: null, email: null, circleId: null, circleName: null, eventIds: [] },
];

const invitation = {
  id: "inv-1",
  templateId: "t1",
  status: "DRAFT" as const,
  content: { partner1: "Priya", partner2: "Rahul" },
  updatedAt: new Date(),
};

function mockDeliveryRow(id: string) {
  return {
    id,
    guestId: "g1",
    guestName: "Asha",
    channel: "EMAIL" as const,
    status: "queued" as const,
    token: "tok",
    sentAt: null,
    deliveredAt: null,
    openedAt: null,
  };
}

describe("delivery FSM", () => {
  it("allows only legal transitions", () => {
    expect(canTransition("queued", "sent")).toBe(true);
    expect(canTransition("sent", "delivered")).toBe(true);
    expect(canTransition("delivered", "opened")).toBe(true);
    expect(canTransition("link_ready", "user_confirmed_sent")).toBe(true);
    expect(canTransition("user_confirmed_sent", "opened")).toBe(true);

    expect(canTransition("opened", "sent")).toBe(false);
    expect(canTransition("queued", "opened")).toBe(false);
    expect(canTransition("link_ready", "delivered")).toBe(false);
    expect(canTransition("failed", "sent")).toBe(false);
  });
});

describe("DeliveryController.sendInvites", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    access.mockResolvedValue({ weddingId: "wed-1", role: "OWNER" });
    invitations.findById.mockResolvedValue(invitation);
    guests.listByWedding.mockResolvedValue(guestList);
    deliveries.create.mockImplementation(async (input) => ({
      ...mockDeliveryRow("d-" + input.guestId),
      status: input.status,
      channel: input.channel,
    }));
  });

  it("rejects an unverified channel", async () => {
    channels.findForUser.mockResolvedValue({ ...emailChannel, verified: false });
    await expect(
      DeliveryController.sendInvites("u1", "s", {
        invitationId: "inv-1",
        guestIds: ["g1"],
        channelId: "ch-1",
        message: "Hi {url}",
      })
    ).rejects.toMatchObject({ code: "VALIDATION" });
  });

  it("email path sends, stores providerMessageId, and skips guests without email", async () => {
    channels.findForUser.mockResolvedValue(emailChannel);
    const result = await DeliveryController.sendInvites("u1", "s", {
      invitationId: "inv-1",
      guestIds: ["g1", "g2"],
      channelId: "ch-1",
      message: "You're invited {couple}: {url}",
    });

    expect(result.sent).toBe(1);
    expect(result.skipped).toEqual([
      { guestId: "g2", guestName: "Raj", reason: "no email" },
    ]);
    expect(email.sendInvite).toHaveBeenCalledWith(
      expect.objectContaining({ to: "asha@x.com", replyTo: "me@x.com" })
    );
    expect(deliveries.setStatus).toHaveBeenCalledWith(
      "d-g1",
      "sent",
      expect.objectContaining({ providerMessageId: "resend-123" })
    );
  });

  it("marks the delivery failed when the email service throws", async () => {
    channels.findForUser.mockResolvedValue(emailChannel);
    email.sendInvite.mockRejectedValueOnce(new Error("boom"));
    const result = await DeliveryController.sendInvites("u1", "s", {
      invitationId: "inv-1",
      guestIds: ["g1"],
      channelId: "ch-1",
      message: "{url}",
    });
    expect(result.sent).toBe(0);
    expect(deliveries.setStatus).toHaveBeenCalledWith("d-g1", "failed");
  });

  it("whatsapp path returns per-guest deep links with the token url", async () => {
    channels.findForUser.mockResolvedValue(waChannel);
    const result = await DeliveryController.sendInvites("u1", "s", {
      invitationId: "inv-1",
      guestIds: ["g1", "g2"],
      channelId: "ch-2",
      message: "Join {couple}! {url}",
    });

    expect(result.links).toHaveLength(1);
    expect(result.links[0].link).toContain("wa.me/919876543210");
    expect(decodeURIComponent(result.links[0].link)).toContain("Priya & Rahul");
    expect(result.skipped[0].reason).toBe("no phone number");
    expect(deliveries.create).toHaveBeenCalledWith(
      expect.objectContaining({ status: "link_ready" })
    );
  });
});

describe("DeliveryController.markUserConfirmedSent", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    access.mockResolvedValue({ weddingId: "wed-1", role: "OWNER" });
  });

  it("transitions link_ready → user_confirmed_sent", async () => {
    deliveries.findForWedding.mockResolvedValue({
      id: "d1",
      status: "link_ready",
      channel: "WHATSAPP",
    });
    await DeliveryController.markUserConfirmedSent("u1", "s", "d1");
    expect(deliveries.setStatus).toHaveBeenCalledWith(
      "d1",
      "user_confirmed_sent",
      expect.anything()
    );
  });

  it("is idempotent and rejects illegal source states", async () => {
    deliveries.findForWedding.mockResolvedValue({
      id: "d1",
      status: "user_confirmed_sent",
      channel: "WHATSAPP",
    });
    await DeliveryController.markUserConfirmedSent("u1", "s", "d1");
    expect(deliveries.setStatus).not.toHaveBeenCalled();

    deliveries.findForWedding.mockResolvedValue({
      id: "d1",
      status: "queued",
      channel: "EMAIL",
    });
    await expect(
      DeliveryController.markUserConfirmedSent("u1", "s", "d1")
    ).rejects.toMatchObject({ code: "VALIDATION" });
  });
});

describe("DeliveryController.handleProviderEvent", () => {
  beforeEach(() => vi.clearAllMocks());

  it("applies delivered then opened, idempotently", async () => {
    deliveries.findByProviderMessageId.mockResolvedValue({
      id: "d1",
      status: "sent",
      channel: "EMAIL",
    });
    expect(await DeliveryController.handleProviderEvent("m1", "delivered")).toBe(true);
    expect(deliveries.setStatus).toHaveBeenCalledWith(
      "d1",
      "delivered",
      expect.anything()
    );

    // Duplicate delivered event — no second write
    deliveries.setStatus.mockClear();
    deliveries.findByProviderMessageId.mockResolvedValue({
      id: "d1",
      status: "delivered",
      channel: "EMAIL",
    });
    expect(await DeliveryController.handleProviderEvent("m1", "delivered")).toBe(true);
    expect(deliveries.setStatus).not.toHaveBeenCalled();
  });

  it("returns false for unknown message ids (dead-letter)", async () => {
    deliveries.findByProviderMessageId.mockResolvedValue(null);
    expect(await DeliveryController.handleProviderEvent("ghost", "opened")).toBe(false);
  });
});
