import { db, type Prisma } from "@wedding-card-planner/db";

export const todoRepository = {
  create(weddingId: string, data: Prisma.TodoCreateWithoutWeddingInput) {
    return db.todo.create({ data: { ...data, weddingId } });
  },

  listForWedding(weddingId: string) {
    return db.todo.findMany({
      where: { weddingId },
      orderBy: [{ completed: "asc" }, { sortOrder: "asc" }],
    });
  },

  update(id: string, data: Prisma.TodoUpdateInput) {
    return db.todo.update({ where: { id }, data });
  },

  delete(id: string) {
    return db.todo.delete({ where: { id } });
  },

  toggle(id: string, completed: boolean) {
    return db.todo.update({ where: { id }, data: { completed } });
  },
};
