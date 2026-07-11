import { beforeEach, describe, expect, it, vi } from "vitest";
import { DeliveryController } from "./delivery.controller";
import { DeliveryRepository } from "@/lib/models/repositories/delivery.repository";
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
  emailService: { sendInvite: vi.fn(async () => ({ id: "resend-2" })) },
}));
vi.mock("@/lib/auth/require-wedding-access", () => ({
  requireWeddingAccess: vi.fn(),
}));

const deliveries = vi.mocked(DeliveryRepository);
const access = vi.mocked(requireWeddingAccess);

const baseDelivery = {
  id: "d1",
  status: "link_ready" as const,
  channel: "SMS" as const,
  guestId: "g1",
  invitationId: "inv-1",
  senderChannelId: "ch-1",
};

describe("DeliveryController.cancelPending (INV-061)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    access.mockResolvedValue({ weddingId: "wed-1", role: "OWNER" });
  });

  it("cancels queued and link_ready deliveries", async () => {
    deliveries.findForWedding.mockResolvedValue(baseDelivery);
    await DeliveryController.cancelPending("u1", "s", "d1");
    expect(deliveries.setStatus).toHaveBeenCalledWith("d1", "failed");
  });

  it("refuses to cancel a delivery that already went out", async () => {
    deliveries.findForWedding.mockResolvedValue({
      ...baseDelivery,
      status: "opened",
    });
    await expect(
      DeliveryController.cancelPending("u1", "s", "d1")
    ).rejects.toMatchObject({ code: "VALIDATION" });
    expect(deliveries.setStatus).not.toHaveBeenCalled();
  });
});

describe("DeliveryController.resendOne (INV-061)", () => {
  beforeEach(async () => {
    vi.clearAllMocks();
    access.mockResolvedValue({ weddingId: "wed-1", role: "OWNER" });

    const { GuestRepository } = await import("@/lib/models/repositories/guest.repository");
    const { InvitationRepository } = await import("@/lib/models/repositories/invitation.repository");
    const { ChannelRepository } = await import("@/lib/models/repositories/channel.repository");
    vi.mocked(GuestRepository.listByWedding).mockResolvedValue([
      { id: "g1", name: "Asha", phone: "+919876543210", email: null, circleId: null, circleName: null, eventIds: [] },
    ]);
    vi.mocked(InvitationRepository.findById).mockResolvedValue({
      id: "inv-1",
      templateId: "t1",
      status: "DRAFT",
      content: { partner1: "P", partner2: "R" },
      updatedAt: new Date(),
    });
    vi.mocked(ChannelRepository.findForUser).mockResolvedValue({
      id: "ch-1",
      type: "SMS",
      value: "+911111111111",
      verified: true,
    });
    deliveries.create.mockResolvedValue({
      id: "d2",
      guestId: "g1",
      guestName: "Asha",
      channel: "SMS",
      status: "link_ready",
      token: "newtok",
      sentAt: null,
      deliveredAt: null,
      openedAt: null,
    });
  });

  it("cancels a pending original and issues a fresh delivery", async () => {
    deliveries.findForWedding.mockResolvedValue(baseDelivery);
    const result = await DeliveryController.resendOne("u1", "s", "d1", "Hi {url}");
    expect(deliveries.setStatus).toHaveBeenCalledWith("d1", "failed");
    expect(deliveries.create).toHaveBeenCalled();
    expect(result.links).toHaveLength(1);
    expect(result.links[0].link).toContain("sms:");
  });

  it("leaves an already-opened original untouched while resending", async () => {
    deliveries.findForWedding.mockResolvedValue({ ...baseDelivery, status: "opened" });
    await DeliveryController.resendOne("u1", "s", "d1", "Hi {url}");
    expect(deliveries.setStatus).not.toHaveBeenCalledWith("d1", "failed");
    expect(deliveries.create).toHaveBeenCalled();
  });
});
