import { z } from "zod";

export const rsvpSubmissionSchema = z.object({
  responses: z
    .array(
      z.object({
        eventId: z.string().min(1),
        status: z.enum(["ACCEPTED", "DECLINED"]),
      })
    )
    .min(1, "Respond to at least one event"),
  headcount: z.coerce.number().int().min(1).max(20),
  dietary: z.string().trim().max(200, "Keep dietary notes under 200 characters").optional(),
});

export type RsvpSubmission = z.infer<typeof rsvpSubmissionSchema>;
