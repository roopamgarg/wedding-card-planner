import { z } from "zod";

export const circleNameSchema = z.object({
  name: z.string().trim().min(1, "Circle name is required"),
});

export const guestInputSchema = z.object({
  name: z.string().trim().min(1, "Guest name is required"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s-]{7,15}$/, "Enter a valid phone number")
    .optional()
    .or(z.literal("").transform(() => undefined)),
  email: z
    .string()
    .trim()
    .email("Enter a valid email")
    .optional()
    .or(z.literal("").transform(() => undefined)),
  circleId: z.string().optional(),
});

export const bulkGuestsSchema = z
  .array(guestInputSchema.omit({ circleId: true }))
  .min(1, "No guests to add");

export type GuestInput = z.infer<typeof guestInputSchema>;
