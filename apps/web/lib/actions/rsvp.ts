"use server";

import { PublicController } from "@/lib/controllers/public.controller";
import { DomainError } from "@/lib/errors/domain-error";

export type RsvpFormState = { error: string | null; done: boolean };

export async function submitRsvpAction(
  token: string,
  input: unknown
): Promise<RsvpFormState> {
  try {
    await PublicController.submitRsvp(token, input);
    return { error: null, done: true };
  } catch (error) {
    if (error instanceof DomainError) return { error: error.message, done: false };
    return { error: "Could not save your RSVP — please try again.", done: false };
  }
}
