import { z } from "zod";

export const DEFAULT_EVENTS = [
  "Haldi",
  "Mehendi/Sangeet",
  "Wedding",
  "Reception",
] as const;

export const DEFAULT_CIRCLES = ["Family", "Friends", "Office"] as const;

export const createWeddingSchema = z.object({
  partner1: z.string().trim().min(1, "Partner name is required"),
  partner2: z.string().trim().min(1, "Partner name is required"),
  date: z.coerce.date().optional(),
  events: z
    .array(z.string().trim().min(1))
    .min(1, "Keep at least one celebration"),
  themeId: z.string().optional(),
});

export type CreateWeddingInput = z.infer<typeof createWeddingSchema>;
