"use server";

import { revalidatePath } from "next/cache";
import { requireSession } from "@/lib/auth/require-session";
import { GuestController } from "@/lib/controllers/guest.controller";

export async function createCircle(slug: string, input: unknown) {
  const session = await requireSession();
  const circle = await GuestController.createCircle(session.userId, slug, input);
  revalidatePath(`/w/${slug}/guests`);
  return circle;
}

export async function renameCircle(slug: string, circleId: string, input: unknown) {
  const session = await requireSession();
  await GuestController.renameCircle(session.userId, slug, circleId, input);
  revalidatePath(`/w/${slug}/guests`);
}

export async function deleteCircle(slug: string, circleId: string) {
  const session = await requireSession();
  await GuestController.deleteCircle(session.userId, slug, circleId);
  revalidatePath(`/w/${slug}/guests`);
}

export async function createGuest(slug: string, input: unknown) {
  const session = await requireSession();
  const guest = await GuestController.createGuest(session.userId, slug, input);
  revalidatePath(`/w/${slug}/guests`);
  return guest;
}

export async function bulkAddGuests(slug: string, input: unknown) {
  const session = await requireSession();
  const count = await GuestController.bulkAddGuests(session.userId, slug, input);
  revalidatePath(`/w/${slug}/guests`);
  return count;
}

export async function updateGuest(slug: string, guestId: string, input: unknown) {
  const session = await requireSession();
  const guest = await GuestController.updateGuest(session.userId, slug, guestId, input);
  revalidatePath(`/w/${slug}/guests`);
  return guest;
}

export async function deleteGuest(slug: string, guestId: string) {
  const session = await requireSession();
  await GuestController.deleteGuest(session.userId, slug, guestId);
  revalidatePath(`/w/${slug}/guests`);
}

export async function toggleGuestEventAccess(
  slug: string,
  guestId: string,
  eventId: string,
  invited: boolean
) {
  const session = await requireSession();
  return GuestController.toggleEventAccess(
    session.userId,
    slug,
    guestId,
    eventId,
    invited
  );
}
