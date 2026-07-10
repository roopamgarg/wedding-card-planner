"use server";

import { revalidatePath } from "next/cache";
import { requireSession } from "@/lib/auth/require-session";
import { EventController } from "@/lib/controllers/event.controller";

export async function createEvent(slug: string, input: unknown) {
  const session = await requireSession();
  const event = await EventController.create(session.userId, slug, input);
  revalidatePath(`/w/${slug}/events`);
  return event;
}

export async function updateEvent(slug: string, eventId: string, input: unknown) {
  const session = await requireSession();
  const event = await EventController.update(session.userId, slug, eventId, input);
  revalidatePath(`/w/${slug}/events`);
  return event;
}

export async function toggleEventActive(slug: string, eventId: string) {
  const session = await requireSession();
  const event = await EventController.toggleActive(session.userId, slug, eventId);
  revalidatePath(`/w/${slug}/events`);
  return event;
}

export async function deleteEvent(slug: string, eventId: string) {
  const session = await requireSession();
  await EventController.delete(session.userId, slug, eventId);
  revalidatePath(`/w/${slug}/events`);
}

export async function reorderEvents(slug: string, orderedIds: string[]) {
  const session = await requireSession();
  const events = await EventController.reorder(session.userId, slug, orderedIds);
  revalidatePath(`/w/${slug}/events`);
  return events;
}
