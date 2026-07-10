import { db, RsvpStatus, type Prisma } from "@wedding-card-planner/db";

export const rsvpRepository = {
  async upsert(
    guestId: string,
    eventId: string | null | undefined,
    data: {
      weddingId: string;
      status?: RsvpStatus;
      plusOne?: number;
      dietaryNotes?: string;
      message?: string;
    },
  ) {
    const respondedAt =
      data.status && data.status !== RsvpStatus.pending ? new Date() : null;
    const payload = {
      status: data.status ?? RsvpStatus.pending,
      plusOne: data.plusOne ?? 0,
      dietaryNotes: data.dietaryNotes,
      message: data.message,
      respondedAt,
    };

    if (eventId) {
      return db.rsvp.upsert({
        where: { guestId_eventId: { guestId, eventId } },
        create: { guestId, eventId, weddingId: data.weddingId, ...payload },
        update: payload,
      });
    }

    const existing = await db.rsvp.findFirst({ where: { guestId, eventId: null } });
    if (existing) {
      return db.rsvp.update({ where: { id: existing.id }, data: payload });
    }
    return db.rsvp.create({
      data: { guestId, weddingId: data.weddingId, ...payload },
    });
  },

  listForWedding(weddingId: string) {
    return db.rsvp.findMany({
      where: { weddingId },
      include: { guest: true },
      orderBy: { updatedAt: "desc" },
    });
  },

  statsForWedding(weddingId: string) {
    return db.rsvp.groupBy({
      by: ["status"],
      where: { weddingId },
      _count: { status: true },
    });
  },

  findByGuestToken(inviteToken: string) {
    return db.rsvp.findMany({
      where: { guest: { inviteToken } },
      include: { guest: true },
    });
  },

  update(id: string, data: Prisma.RsvpUpdateInput) {
    return db.rsvp.update({ where: { id }, data });
  },
};
