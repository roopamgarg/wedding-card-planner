import { z } from "zod";
import { DomainError } from "@/lib/errors/domain-error";
import { requireWeddingAccess } from "@/lib/auth/require-wedding-access";
import { TodoRepository, type TodoDTO } from "@/lib/models/repositories/todo.repository";

const todoInputSchema = z.object({
  title: z.string().trim().min(1, "What needs doing?"),
  priority: z.coerce.number().int().min(1).max(3).default(2),
  dueDate: z.coerce.date().optional(),
});

export const TodoController = {
  async list(userId: string, slug: string): Promise<TodoDTO[]> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    return TodoRepository.listByWedding(weddingId);
  },

  async create(userId: string, slug: string, rawInput: unknown): Promise<TodoDTO> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    const parsed = todoInputSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new DomainError("VALIDATION", parsed.error.issues[0].message);
    }
    return TodoRepository.create(weddingId, parsed.data);
  },

  async toggleDone(userId: string, slug: string, todoId: string): Promise<TodoDTO> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    const todo = await TodoRepository.toggleDone(weddingId, todoId);
    if (!todo) throw new DomainError("NOT_FOUND", "Todo not found.");
    return todo;
  },

  async delete(userId: string, slug: string, todoId: string): Promise<void> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    const deleted = await TodoRepository.delete(weddingId, todoId);
    if (!deleted) throw new DomainError("NOT_FOUND", "Todo not found.");
  },
};
