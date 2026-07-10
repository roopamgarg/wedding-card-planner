import { z } from "zod";

export const createWeddingSchema = z.object({
  partner1: z.string().min(1),
  partner2: z.string().min(1),
  date: z.coerce.date().optional(),
  themeId: z.string().optional(),
});

export const updateWeddingSchema = createWeddingSchema.partial();

export type CreateWeddingInput = z.infer<typeof createWeddingSchema>;
export type UpdateWeddingInput = z.infer<typeof updateWeddingSchema>;
