import { z } from "zod";

export const eventInputSchema = z.object({
  name: z.string().trim().min(1, "Event name is required"),
  date: z.coerce.date().optional(),
  startTime: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use 24h HH:MM format")
    .optional()
    .or(z.literal("").transform(() => undefined)),
  venue: z.string().trim().optional(),
});

export type EventInput = z.infer<typeof eventInputSchema>;
