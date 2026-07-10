import { db, type Prisma } from "@wedding-card-planner/db";

export const eventRepository = {
  create(weddingId: string, data: Prisma.EventCreateWithoutWeddingInput) {
    return db.event.create({ data: { ...data, weddingId } });
  },

  findById(id: string) {
    return db.event.findUnique({ where: { id } });
  },

  listForWedding(weddingId: string) {
    return db.event.findMany({
      where: { weddingId },
      orderBy: { sortOrder: "asc" },
    });
  },

  update(id: string, data: Prisma.EventUpdateInput) {
    return db.event.update({ where: { id }, data });
  },

  delete(id: string) {
    return db.event.delete({ where: { id } });
  },
};
