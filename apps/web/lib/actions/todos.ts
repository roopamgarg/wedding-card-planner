"use server";

import { revalidatePath } from "next/cache";
import { requireSession } from "@/lib/auth/require-session";
import { TodoController } from "@/lib/controllers/todo.controller";

export async function createTodo(slug: string, input: unknown) {
  const session = await requireSession();
  const todo = await TodoController.create(session.userId, slug, input);
  revalidatePath(`/w/${slug}/dashboard`);
  return todo;
}

export async function toggleTodo(slug: string, todoId: string) {
  const session = await requireSession();
  const todo = await TodoController.toggleDone(session.userId, slug, todoId);
  revalidatePath(`/w/${slug}/dashboard`);
  return todo;
}

export async function deleteTodo(slug: string, todoId: string) {
  const session = await requireSession();
  await TodoController.delete(session.userId, slug, todoId);
  revalidatePath(`/w/${slug}/dashboard`);
}
