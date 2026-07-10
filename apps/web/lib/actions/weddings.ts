"use server";

import { requireSession } from "@/lib/auth/require-session";
import { requireWeddingAccess } from "@/lib/auth/require-wedding-access";
import { weddingController } from "@/lib/controllers/wedding.controller";
import type { CreateWeddingInput, UpdateWeddingInput } from "@/lib/validators/wedding.schema";

export async function createWeddingAction(input: CreateWeddingInput) {
  const auth = await requireSession();
  return weddingController.create(auth.user.id, input);
}

export async function listWeddingsAction() {
  const auth = await requireSession();
  return weddingController.listForUser(auth.user.id);
}

export async function getWeddingBySlugAction(slug: string) {
  await requireSession();
  return weddingController.getBySlug(slug);
}

export async function updateWeddingAction(weddingId: string, input: UpdateWeddingInput) {
  await requireWeddingAccess(weddingId);
  return weddingController.update(weddingId, input);
}
