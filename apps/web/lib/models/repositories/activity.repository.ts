import { prisma } from "@wedding-card-planner/db";

export type ActivityDTO = {
  id: string;
  type: string;
  message: string;
  createdAt: Date;
};

export const ActivityRepository = {
  async create(input: {
    weddingId: string;
    type: string;
    message: string;
  }): Promise<ActivityDTO> {
    const activity = await prisma.activity.create({
      data: input,
      select: { id: true, type: true, message: true, createdAt: true },
    });
    return activity;
  },

  async listByWedding(weddingId: string, limit = 20): Promise<ActivityDTO[]> {
    return prisma.activity.findMany({
      where: { weddingId },
      orderBy: { createdAt: "desc" },
      take: limit,
      select: { id: true, type: true, message: true, createdAt: true },
    });
  },
};
