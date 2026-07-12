import { prisma, type RsvpStatus } from "@wedding-card-planner/db";

export type RsvpRowDTO = {
  guestId: string;
  guestName: string;
  eventId: string;
  eventName: string;
  status: RsvpStatus;
  headcount: number;
  dietary: string | null;
  updatedAt: Date;
};

export const RsvpRepository = {
  /** Idempotent per (guestId, eventId) — resubmission updates, never duplicates. */
  async upsertResponses(input: {
    weddingId: string;
    guestId: string;
    responses: { eventId: string; status: RsvpStatus }[];
    headcount: number;
    dietary?: string;
  }): Promise<void> {
    await prisma.$transaction(
      input.responses.map((r) =>
        prisma.rsvp.upsert({
          where: { guestId_eventId: { guestId: input.guestId, eventId: r.eventId } },
          create: {
            weddingId: input.weddingId,
            guestId: input.guestId,
            eventId: r.eventId,
            status: r.status,
            headcount: input.headcount,
            dietary: input.dietary,
          },
          update: {
            status: r.status,
            headcount: input.headcount,
            dietary: input.dietary,
          },
        })
      )
    );
  },

  async listByWedding(weddingId: string): Promise<RsvpRowDTO[]> {
    const rows = await prisma.rsvp.findMany({
      where: { weddingId },
      orderBy: { updatedAt: "desc" },
      select: {
        guestId: true,
        guest: { select: { name: true } },
        eventId: true,
        event: { select: { name: true } },
        status: true,
        headcount: true,
        dietary: true,
        updatedAt: true,
      },
    });
    return rows.map((r) => ({
      guestId: r.guestId,
      guestName: r.guest.name,
      eventId: r.eventId,
      eventName: r.event.name,
      status: r.status,
      headcount: r.headcount,
      dietary: r.dietary,
      updatedAt: r.updatedAt,
    }));
  },
};
