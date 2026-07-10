import { z } from "zod";

export const createGuestSchema = z.object({
  name: z.string().min(1),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional(),
  notes: z.string().optional(),
  circleId: z.string().optional(),
});

export const updateGuestSchema = createGuestSchema.partial();

export const createCircleSchema = z.object({
  name: z.string().min(1),
  color: z.string().optional(),
  sortOrder: z.number().int().optional(),
});

export const pasteGuestsSchema = z.object({
  text: z.string().min(1),
  circleId: z.string().optional(),
});

export const toggleEventAccessSchema = z.object({
  guestId: z.string(),
  eventId: z.string(),
  hasAccess: z.boolean(),
});

export type CreateGuestInput = z.infer<typeof createGuestSchema>;
export type UpdateGuestInput = z.infer<typeof updateGuestSchema>;
export type CreateCircleInput = z.infer<typeof createCircleSchema>;
export type PasteGuestsInput = z.infer<typeof pasteGuestsSchema>;
export type ToggleEventAccessInput = z.infer<typeof toggleEventAccessSchema>;
