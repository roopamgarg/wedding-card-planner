import { prisma } from "@wedding-card-planner/db";

export type TodoDTO = {
  id: string;
  title: string;
  priority: number; // 1 = high, 2 = medium, 3 = low
  dueDate: Date | null;
  done: boolean;
};

const todoSelect = {
  id: true,
  title: true,
  priority: true,
  dueDate: true,
  done: true,
} as const;

export const TodoRepository = {
  /** Open items first, then priority, then due date (undated last). */
  async listByWedding(weddingId: string): Promise<TodoDTO[]> {
    return prisma.todo.findMany({
      where: { weddingId },
      orderBy: [
        { done: "asc" },
        { priority: "asc" },
        { dueDate: { sort: "asc", nulls: "last" } },
      ],
      select: todoSelect,
    });
  },

  async create(
    weddingId: string,
    input: { title: string; priority: number; dueDate?: Date }
  ): Promise<TodoDTO> {
    return prisma.todo.create({
      data: { weddingId, ...input },
      select: todoSelect,
    });
  },

  async toggleDone(weddingId: string, todoId: string): Promise<TodoDTO | null> {
    const todo = await prisma.todo.findFirst({
      where: { id: todoId, weddingId },
      select: { done: true },
    });
    if (!todo) return null;
    return prisma.todo.update({
      where: { id: todoId },
      data: { done: !todo.done },
      select: todoSelect,
    });
  },

  async delete(weddingId: string, todoId: string): Promise<boolean> {
    const result = await prisma.todo.deleteMany({ where: { id: todoId, weddingId } });
    return result.count > 0;
  },
};
