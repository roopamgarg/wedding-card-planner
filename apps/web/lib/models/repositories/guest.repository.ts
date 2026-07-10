import { prisma } from "@wedding-card-planner/db";

export type GuestDTO = {
  id: string;
  name: string;
  phone: string | null;
  email: string | null;
  circleId: string | null;
  circleName: string | null;
  eventIds: string[];
};

const guestInclude = {
  circle: { select: { name: true } },
  eventAccess: { select: { eventId: true } },
} as const;

type GuestRow = {
  id: string;
  name: string;
  phone: string | null;
  email: string | null;
  circleId: string | null;
  circle: { name: string } | null;
  eventAccess: { eventId: string }[];
};

function toDTO(g: GuestRow): GuestDTO {
  return {
    id: g.id,
    name: g.name,
    phone: g.phone,
    email: g.email,
    circleId: g.circleId,
    circleName: g.circle?.name ?? null,
    eventIds: g.eventAccess.map((a) => a.eventId),
  };
}

export const GuestRepository = {
  async listByWedding(weddingId: string): Promise<GuestDTO[]> {
    const guests = await prisma.guest.findMany({
      where: { weddingId },
      orderBy: { createdAt: "asc" },
      include: guestInclude,
    });
    return guests.map(toDTO);
  },

  async create(
    weddingId: string,
    input: { name: string; phone?: string; email?: string; circleId?: string }
  ): Promise<GuestDTO> {
    const guest = await prisma.guest.create({
      data: { weddingId, ...input },
      include: guestInclude,
    });
    return toDTO(guest);
  },

  async bulkCreate(
    weddingId: string,
    inputs: { name: string; phone?: string; email?: string }[]
  ): Promise<number> {
    const result = await prisma.guest.createMany({
      data: inputs.map((input) => ({ weddingId, ...input })),
    });
    return result.count;
  },

  async update(
    weddingId: string,
    guestId: string,
    input: Partial<{ name: string; phone: string | null; email: string | null; circleId: string | null }>
  ): Promise<GuestDTO | null> {
    const result = await prisma.guest.updateMany({
      where: { id: guestId, weddingId },
      data: input,
    });
    if (result.count === 0) return null;
    const guest = await prisma.guest.findUnique({
      where: { id: guestId },
      include: guestInclude,
    });
    return guest ? toDTO(guest) : null;
  },

  async delete(weddingId: string, guestId: string): Promise<boolean> {
    const result = await prisma.guest.deleteMany({
      where: { id: guestId, weddingId },
    });
    return result.count > 0;
  },

  /** Idempotent set of a guest×event access cell. Returns the new state. */
  async setEventAccess(
    weddingId: string,
    guestId: string,
    eventId: string,
    invited: boolean
  ): Promise<boolean | null> {
    const guest = await prisma.guest.findFirst({
      where: { id: guestId, weddingId },
      select: { id: true },
    });
    const event = await prisma.event.findFirst({
      where: { id: eventId, weddingId },
      select: { id: true },
    });
    if (!guest || !event) return null;

    if (invited) {
      await prisma.guestEventAccess.upsert({
        where: { guestId_eventId: { guestId, eventId } },
        create: { weddingId, guestId, eventId },
        update: {},
      });
    } else {
      await prisma.guestEventAccess.deleteMany({ where: { guestId, eventId } });
    }
    return invited;
  },
};
