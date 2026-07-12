import { z } from "zod";

export const invitationContentSchema = z.object({
  partner1: z.string().trim().min(1, "Partner name is required"),
  partner2: z.string().trim().min(1, "Partner name is required"),
  date: z.string().trim().optional(),
  venue: z.string().trim().optional(),
  message: z.string().trim().max(500, "Keep the message under 500 characters").optional(),
  /** Must be one of the template's allowedColors — enforced in the controller. */
  primaryColor: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/, "Pick a color from the palette")
    .optional(),
});

export type InvitationContent = z.infer<typeof invitationContentSchema>;
