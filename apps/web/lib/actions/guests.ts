"use server";

import { requireWeddingAccess } from "@/lib/auth/require-wedding-access";
import { guestController } from "@/lib/controllers/guest.controller";
import type {
  CreateCircleInput,
  CreateGuestInput,
  PasteGuestsInput,
  ToggleEventAccessInput,
  UpdateGuestInput,
} from "@/lib/validators/guest.schema";

export async function listGuestsAction(weddingId: string) {
  await requireWeddingAccess(weddingId);
  return guestController.list(weddingId);
}

export async function createGuestAction(weddingId: string, input: CreateGuestInput) {
  await requireWeddingAccess(weddingId);
  return guestController.create(weddingId, input);
}

export async function updateGuestAction(
  weddingId: string,
  guestId: string,
  input: UpdateGuestInput,
) {
  await requireWeddingAccess(weddingId);
  return guestController.update(weddingId, guestId, input);
}

export async function deleteGuestAction(weddingId: string, guestId: string) {
  await requireWeddingAccess(weddingId);
  return guestController.delete(weddingId, guestId);
}

export async function pasteGuestsAction(weddingId: string, input: PasteGuestsInput) {
  await requireWeddingAccess(weddingId);
  return guestController.pasteImport(weddingId, input);
}

export async function toggleEventAccessAction(
  weddingId: string,
  input: ToggleEventAccessInput,
) {
  await requireWeddingAccess(weddingId);
  return guestController.toggleEventAccess(weddingId, input);
}

export async function listCirclesAction(weddingId: string) {
  await requireWeddingAccess(weddingId);
  return guestController.listCircles(weddingId);
}

export async function createCircleAction(weddingId: string, input: CreateCircleInput) {
  await requireWeddingAccess(weddingId);
  return guestController.createCircle(weddingId, input);
}

export async function listEventAccessAction(weddingId: string) {
  await requireWeddingAccess(weddingId);
  return guestController.listEventAccess(weddingId);
}
