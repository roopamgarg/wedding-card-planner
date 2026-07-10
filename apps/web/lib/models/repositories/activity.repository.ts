import { db, type Prisma } from "@wedding-card-planner/db";

export const activityRepository = {
  create(
    weddingId: string,
    type: string,
    message: string,
    metadata?: Prisma.InputJsonValue,
  ) {
    return db.activity.create({
      data: { weddingId, type, message, metadata },
    });
  },

  listForWedding(weddingId: string, limit = 20) {
    return db.activity.findMany({
      where: { weddingId },
      orderBy: { createdAt: "desc" },
      take: limit,
    });
  },
};
