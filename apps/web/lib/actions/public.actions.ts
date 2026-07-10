"use server";

import { publicController } from "@/lib/controllers/public.controller";

export async function getPublicInvite(token: string) {
  return publicController.getInviteByToken(token);
}

export async function getPublicRsvp(token: string) {
  return publicController.getRsvpByToken(token);
}

export async function submitPublicRsvp(
  token: string,
  input: { status: string; eventIds: string[]; message?: string },
) {
  return publicController.submitRsvp(token, {
    status: input.status as "pending" | "accepted" | "declined" | "maybe",
    eventIds: input.eventIds,
    message: input.message,
  });
}
