"use server";

import { requireWeddingAccess } from "@/lib/auth/require-wedding-access";
import { deliveryController } from "@/lib/controllers/delivery.controller";
import type { SendInvitesInput } from "@/lib/validators/delivery.schema";

export async function listDeliveriesAction(weddingId: string) {
  await requireWeddingAccess(weddingId);
  return deliveryController.list(weddingId);
}

export async function sendInvitesAction(weddingId: string, input: SendInvitesInput) {
  await requireWeddingAccess(weddingId);
  return deliveryController.sendInvites(weddingId, input);
}

export async function markDeliverySentAction(weddingId: string, deliveryId: string) {
  await requireWeddingAccess(weddingId);
  return deliveryController.markAsSent(weddingId, deliveryId);
}

export async function resendDeliveryAction(weddingId: string, deliveryId: string) {
  await requireWeddingAccess(weddingId);
  return deliveryController.resend(weddingId, deliveryId);
}

export async function cancelDeliveryAction(weddingId: string, deliveryId: string) {
  await requireWeddingAccess(weddingId);
  return deliveryController.cancel(weddingId, deliveryId);
}
