import { DomainError } from "@/lib/errors/domain-error";
import { todoRepository } from "@/lib/models/repositories/todo.repository";
import { z } from "zod";

const createTodoSchema = z.object({
  title: z.string().min(1),
  dueDate: z.coerce.date().optional(),
  sortOrder: z.number().int().optional(),
});

const updateTodoSchema = createTodoSchema.partial().extend({
  completed: z.boolean().optional(),
});

export const todoController = {
  list(weddingId: string) {
    return todoRepository.listForWedding(weddingId);
  },

  async create(weddingId: string, input: z.infer<typeof createTodoSchema>) {
    const data = createTodoSchema.parse(input);
    return todoRepository.create(weddingId, data);
  },

  async update(weddingId: string, todoId: string, input: z.infer<typeof updateTodoSchema>) {
    const data = updateTodoSchema.parse(input);
    const todos = await todoRepository.listForWedding(weddingId);
    if (!todos.some((t) => t.id === todoId)) {
      throw new DomainError("NOT_FOUND", "Todo not found");
    }
    return todoRepository.update(todoId, data);
  },

  async toggle(weddingId: string, todoId: string, completed: boolean) {
    const todos = await todoRepository.listForWedding(weddingId);
    if (!todos.some((t) => t.id === todoId)) {
      throw new DomainError("NOT_FOUND", "Todo not found");
    }
    return todoRepository.toggle(todoId, completed);
  },

  async delete(weddingId: string, todoId: string) {
    const todos = await todoRepository.listForWedding(weddingId);
    if (!todos.some((t) => t.id === todoId)) {
      throw new DomainError("NOT_FOUND", "Todo not found");
    }
    return todoRepository.delete(todoId);
  },
};
