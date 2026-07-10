"use server";

import { requireWeddingAccess } from "@/lib/auth/require-wedding-access";
import { eventController } from "@/lib/controllers/event.controller";
import type { CreateEventInput, UpdateEventInput } from "@/lib/validators/event.schema";

export async function listEventsAction(weddingId: string) {
  await requireWeddingAccess(weddingId);
  return eventController.list(weddingId);
}

export async function createEventAction(weddingId: string, input: CreateEventInput) {
  await requireWeddingAccess(weddingId);
  return eventController.create(weddingId, input);
}

export async function updateEventAction(
  weddingId: string,
  eventId: string,
  input: UpdateEventInput,
) {
  await requireWeddingAccess(weddingId);
  return eventController.update(weddingId, eventId, input);
}

export async function deleteEventAction(weddingId: string, eventId: string) {
  await requireWeddingAccess(weddingId);
  return eventController.delete(weddingId, eventId);
}
