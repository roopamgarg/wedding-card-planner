import { RsvpStatus } from "@wedding-card-planner/db";
import { DomainError } from "@/lib/errors/domain-error";
import { activityRepository } from "@/lib/models/repositories/activity.repository";
import { rsvpRepository } from "@/lib/models/repositories/rsvp.repository";
import { z } from "zod";

const respondSchema = z.object({
  guestId: z.string(),
  eventId: z.string().optional(),
  status: z.nativeEnum(RsvpStatus),
  plusOne: z.number().int().min(0).optional(),
  dietaryNotes: z.string().optional(),
  message: z.string().optional(),
});

export const rsvpController = {
  list(weddingId: string) {
    return rsvpRepository.listForWedding(weddingId);
  },

  stats(weddingId: string) {
    return rsvpRepository.statsForWedding(weddingId);
  },

  async respond(weddingId: string, input: z.infer<typeof respondSchema>) {
    const data = respondSchema.parse(input);
    const rsvp = await rsvpRepository.upsert(data.guestId, data.eventId ?? null, {
      weddingId,
      status: data.status,
      plusOne: data.plusOne,
      dietaryNotes: data.dietaryNotes,
      message: data.message,
    });
    await activityRepository.create(
      weddingId,
      "rsvp.updated",
      `RSVP updated to ${data.status}`,
    );
    return rsvp;
  },

  async getByToken(inviteToken: string) {
    const rsvps = await rsvpRepository.findByGuestToken(inviteToken);
    if (rsvps.length === 0) throw new DomainError("NOT_FOUND", "RSVP not found");
    return rsvps;
  },
};
