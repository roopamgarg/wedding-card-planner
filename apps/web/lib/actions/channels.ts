"use server";

import { revalidatePath } from "next/cache";
import type { ChannelType } from "@wedding-card-planner/db";
import { requireSession } from "@/lib/auth/require-session";
import { ChannelController } from "@/lib/controllers/channel.controller";

export async function linkChannel(slug: string, type: ChannelType, value: string) {
  const session = await requireSession();
  const result = await ChannelController.link(session.userId, type, value);
  revalidatePath(`/w/${slug}/settings/channels`);
  return result;
}

export async function resendChannelCode(slug: string, channelId: string) {
  const session = await requireSession();
  return ChannelController.resendCode(session.userId, channelId);
}

export async function verifyChannel(slug: string, channelId: string, code: string) {
  const session = await requireSession();
  const channel = await ChannelController.verify(session.userId, channelId, code);
  revalidatePath(`/w/${slug}/settings/channels`);
  return channel;
}

export async function unlinkChannel(slug: string, channelId: string) {
  const session = await requireSession();
  await ChannelController.unlink(session.userId, channelId);
  revalidatePath(`/w/${slug}/settings/channels`);
}

export async function connectWhatsAppBusiness(slug: string, code: string) {
  const session = await requireSession();
  const channel = await ChannelController.connectWhatsAppBusiness(
    session.userId,
    code
  );
  revalidatePath(`/w/${slug}/settings/channels`);
  return channel;
}
