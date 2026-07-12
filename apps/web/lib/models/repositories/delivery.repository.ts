import { prisma, type ChannelType, type DeliveryStatus } from "@wedding-card-planner/db";

export type DeliveryDTO = {
  id: string;
  guestId: string;
  guestName: string;
  channel: ChannelType;
  status: DeliveryStatus;
  token: string;
  sentAt: Date | null;
  deliveredAt: Date | null;
  openedAt: Date | null;
};

const deliverySelect = {
  id: true,
  guestId: true,
  guest: { select: { name: true } },
  channel: true,
  status: true,
  token: true,
  sentAt: true,
  deliveredAt: true,
  openedAt: true,
} as const;

type Row = {
  id: string;
  guestId: string;
  guest: { name: string };
  channel: ChannelType;
  status: DeliveryStatus;
  token: string;
  sentAt: Date | null;
  deliveredAt: Date | null;
  openedAt: Date | null;
};

const toDTO = (d: Row): DeliveryDTO => ({
  id: d.id,
  guestId: d.guestId,
  guestName: d.guest.name,
  channel: d.channel,
  status: d.status,
  token: d.token,
  sentAt: d.sentAt,
  deliveredAt: d.deliveredAt,
  openedAt: d.openedAt,
});

export const DeliveryRepository = {
  async listByWedding(weddingId: string): Promise<DeliveryDTO[]> {
    const rows = await prisma.delivery.findMany({
      where: { weddingId },
      orderBy: { createdAt: "desc" },
      select: deliverySelect,
    });
    return rows.map(toDTO);
  },

  async create(input: {
    weddingId: string;
    invitationId: string;
    guestId: string;
    token: string;
    channel: ChannelType;
    senderChannelId: string;
    status: DeliveryStatus;
  }): Promise<DeliveryDTO> {
    const row = await prisma.delivery.create({
      data: input,
      select: deliverySelect,
    });
    return toDTO(row);
  },

  async findForWedding(weddingId: string, deliveryId: string) {
    return prisma.delivery.findFirst({
      where: { id: deliveryId, weddingId },
      select: {
        id: true,
        status: true,
        channel: true,
        guestId: true,
        invitationId: true,
        senderChannelId: true,
      },
    });
  },

  /** Public token lookup with everything the guest-facing pages need. */
  async findByTokenWithContext(token: string) {
    return prisma.delivery.findUnique({
      where: { token },
      select: {
        id: true,
        status: true,
        weddingId: true,
        guest: {
          select: {
            id: true,
            name: true,
            eventAccess: {
              select: {
                event: { select: { id: true, name: true, date: true, active: true } },
              },
            },
            rsvps: {
              select: { eventId: true, status: true, headcount: true, dietary: true },
            },
          },
        },
        invitation: {
          select: {
            contentJson: true,
            template: { select: { configJson: true } },
          },
        },
      },
    });
  },

  async findByProviderMessageId(providerMessageId: string) {
    return prisma.delivery.findUnique({
      where: { providerMessageId },
      select: { id: true, status: true, channel: true },
    });
  },

  async setStatus(
    deliveryId: string,
    status: DeliveryStatus,
    stamps?: Partial<{ sentAt: Date; deliveredAt: Date; openedAt: Date; providerMessageId: string }>
  ): Promise<void> {
    await prisma.delivery.update({
      where: { id: deliveryId },
      data: { status, ...stamps },
    });
  },
};
