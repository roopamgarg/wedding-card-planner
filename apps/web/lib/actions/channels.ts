"use server";

import { requireSession } from "@/lib/auth/require-session";
import { requireWeddingAccess } from "@/lib/auth/require-wedding-access";
import { channelController } from "@/lib/controllers/channel.controller";
import type { LinkChannelInput, VerifyOtpInput } from "@/lib/validators/channel.schema";

export async function listChannelsAction(weddingId: string) {
  await requireWeddingAccess(weddingId);
  return channelController.list(weddingId);
}

export async function sendChannelOtpAction(weddingId: string, input: LinkChannelInput) {
  const { auth } = await requireWeddingAccess(weddingId);
  return channelController.sendOtp(auth.user.id, weddingId, input);
}

export async function verifyChannelOtpAction(weddingId: string, input: VerifyOtpInput) {
  const { auth } = await requireWeddingAccess(weddingId);
  return channelController.verifyOtp(auth.user.id, weddingId, input);
}

export async function linkChannelAction(weddingId: string, input: LinkChannelInput) {
  const auth = await requireSession();
  await requireWeddingAccess(weddingId);
  return channelController.sendOtp(auth.user.id, weddingId, input);
}
