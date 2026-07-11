"use server";

import { revalidatePath } from "next/cache";
import { requireSession } from "@/lib/auth/require-session";
import { DeliveryController, type SendResult } from "@/lib/controllers/delivery.controller";

export async function sendInvites(
  slug: string,
  input: { invitationId: string; guestIds: string[]; channelId: string; message: string }
): Promise<SendResult> {
  const session = await requireSession();
  const result = await DeliveryController.sendInvites(session.userId, slug, input);
  revalidatePath(`/w/${slug}/share`);
  return result;
}

export async function markDeliverySent(slug: string, deliveryId: string) {
  const session = await requireSession();
  await DeliveryController.markUserConfirmedSent(session.userId, slug, deliveryId);
  revalidatePath(`/w/${slug}/share`);
}

export async function cancelDelivery(slug: string, deliveryId: string) {
  const session = await requireSession();
  await DeliveryController.cancelPending(session.userId, slug, deliveryId);
  revalidatePath(`/w/${slug}/share`);
}

export async function resendDelivery(
  slug: string,
  deliveryId: string,
  message: string
): Promise<SendResult> {
  const session = await requireSession();
  const result = await DeliveryController.resendOne(
    session.userId,
    slug,
    deliveryId,
    message
  );
  revalidatePath(`/w/${slug}/share`);
  return result;
}
