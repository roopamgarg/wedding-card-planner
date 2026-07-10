"use server";

import { requireWeddingAccess } from "@/lib/auth/require-wedding-access";
import { rsvpController } from "@/lib/controllers/rsvp.controller";
import { RsvpStatus } from "@wedding-card-planner/db";

export async function listRsvpsAction(weddingId: string) {
  await requireWeddingAccess(weddingId);
  return rsvpController.list(weddingId);
}

export async function rsvpStatsAction(weddingId: string) {
  await requireWeddingAccess(weddingId);
  return rsvpController.stats(weddingId);
}

export async function respondRsvpAction(
  weddingId: string,
  input: {
    guestId: string;
    eventId?: string;
    status: RsvpStatus;
    plusOne?: number;
    dietaryNotes?: string;
    message?: string;
  },
) {
  await requireWeddingAccess(weddingId);
  return rsvpController.respond(weddingId, input);
}

export async function getRsvpByTokenAction(inviteToken: string) {
  return rsvpController.getByToken(inviteToken);
}
