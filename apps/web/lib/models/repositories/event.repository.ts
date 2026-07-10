import { prisma } from "@wedding-card-planner/db";

export type EventDTO = {
  id: string;
  name: string;
  date: Date | null;
  startTime: string | null;
  venue: string | null;
  active: boolean;
  sortOrder: number;
};

const eventSelect = {
  id: true,
  name: true,
  date: true,
  startTime: true,
  venue: true,
  active: true,
  sortOrder: true,
} as const;

export const EventRepository = {
  async listByWedding(weddingId: string): Promise<EventDTO[]> {
    return prisma.event.findMany({
      where: { weddingId },
      orderBy: { sortOrder: "asc" },
      select: eventSelect,
    });
  },

  async create(
    weddingId: string,
    input: { name: string; date?: Date; startTime?: string; venue?: string }
  ): Promise<EventDTO> {
    const last = await prisma.event.findFirst({
      where: { weddingId },
      orderBy: { sortOrder: "desc" },
      select: { sortOrder: true },
    });
    return prisma.event.create({
      data: { weddingId, ...input, sortOrder: (last?.sortOrder ?? -1) + 1 },
      select: eventSelect,
    });
  },

  /** Update/delete are wedding-scoped so one tenant can't touch another's rows. */
  async update(
    weddingId: string,
    eventId: string,
    input: Partial<{ name: string; date: Date | null; startTime: string | null; venue: string | null }>
  ): Promise<EventDTO | null> {
    const result = await prisma.event.updateMany({
      where: { id: eventId, weddingId },
      data: input,
    });
    if (result.count === 0) return null;
    return prisma.event.findUnique({ where: { id: eventId }, select: eventSelect });
  },

  async toggleActive(weddingId: string, eventId: string): Promise<EventDTO | null> {
    const event = await prisma.event.findFirst({
      where: { id: eventId, weddingId },
      select: { active: true },
    });
    if (!event) return null;
    return prisma.event.update({
      where: { id: eventId },
      data: { active: !event.active },
      select: eventSelect,
    });
  },

  async delete(weddingId: string, eventId: string): Promise<boolean> {
    const result = await prisma.event.deleteMany({
      where: { id: eventId, weddingId },
    });
    return result.count > 0;
  },

  /** Persists the given id order as sortOrder 0..n-1. */
  async reorder(weddingId: string, orderedIds: string[]): Promise<void> {
    await prisma.$transaction(
      orderedIds.map((id, sortOrder) =>
        prisma.event.updateMany({ where: { id, weddingId }, data: { sortOrder } })
      )
    );
  },
};
