"use server";

import { requireWeddingAccess } from "@/lib/auth/require-wedding-access";
import { todoController } from "@/lib/controllers/todo.controller";

export async function listTodosAction(weddingId: string) {
  await requireWeddingAccess(weddingId);
  return todoController.list(weddingId);
}

export async function createTodoAction(
  weddingId: string,
  input: { title: string; dueDate?: Date; sortOrder?: number },
) {
  await requireWeddingAccess(weddingId);
  return todoController.create(weddingId, input);
}

export async function updateTodoAction(
  weddingId: string,
  todoId: string,
  input: { title?: string; dueDate?: Date; sortOrder?: number; completed?: boolean },
) {
  await requireWeddingAccess(weddingId);
  return todoController.update(weddingId, todoId, input);
}

export async function toggleTodoAction(weddingId: string, todoId: string, completed: boolean) {
  await requireWeddingAccess(weddingId);
  return todoController.toggle(weddingId, todoId, completed);
}

export async function deleteTodoAction(weddingId: string, todoId: string) {
  await requireWeddingAccess(weddingId);
  return todoController.delete(weddingId, todoId);
}
