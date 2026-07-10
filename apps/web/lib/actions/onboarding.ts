"use server";

import { requireSession } from "@/lib/auth/require-session";
import { requireWeddingAccess } from "@/lib/auth/require-wedding-access";
import { dashboardController } from "@/lib/controllers/dashboard.controller";
import { weddingController } from "@/lib/controllers/wedding.controller";
import type { CreateWeddingInput } from "@/lib/validators/wedding.schema";

export async function onboardWeddingAction(input: CreateWeddingInput) {
  const auth = await requireSession();
  return weddingController.create(auth.user.id, input);
}

export async function dashboardStatsAction(weddingId: string) {
  await requireWeddingAccess(weddingId);
  return dashboardController.stats(weddingId);
}

export async function dashboardActivityAction(weddingId: string, limit?: number) {
  await requireWeddingAccess(weddingId);
  return dashboardController.activity(weddingId, limit);
}

export async function dashboardCountdownAction(weddingId: string) {
  await requireWeddingAccess(weddingId);
  return dashboardController.countdown(weddingId);
}
