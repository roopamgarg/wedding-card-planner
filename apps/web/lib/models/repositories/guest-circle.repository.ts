import { prisma } from "@wedding-card-planner/db";

export type CircleDTO = {
  id: string;
  name: string;
  guestCount: number;
};

export const GuestCircleRepository = {
  async listByWedding(weddingId: string): Promise<CircleDTO[]> {
    const circles = await prisma.guestCircle.findMany({
      where: { weddingId },
      orderBy: { createdAt: "asc" },
      select: { id: true, name: true, _count: { select: { guests: true } } },
    });
    return circles.map((c) => ({
      id: c.id,
      name: c.name,
      guestCount: c._count.guests,
    }));
  },

  async create(weddingId: string, name: string): Promise<CircleDTO> {
    const circle = await prisma.guestCircle.create({
      data: { weddingId, name },
      select: { id: true, name: true },
    });
    return { ...circle, guestCount: 0 };
  },

  async rename(weddingId: string, circleId: string, name: string): Promise<boolean> {
    const result = await prisma.guestCircle.updateMany({
      where: { id: circleId, weddingId },
      data: { name },
    });
    return result.count > 0;
  },

  async countGuests(weddingId: string, circleId: string): Promise<number | null> {
    const circle = await prisma.guestCircle.findFirst({
      where: { id: circleId, weddingId },
      select: { _count: { select: { guests: true } } },
    });
    return circle ? circle._count.guests : null;
  },

  async delete(weddingId: string, circleId: string): Promise<boolean> {
    const result = await prisma.guestCircle.deleteMany({
      where: { id: circleId, weddingId },
    });
    return result.count > 0;
  },
};
