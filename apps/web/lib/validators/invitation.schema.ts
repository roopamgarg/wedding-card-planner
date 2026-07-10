import { z } from "zod";

export const createInvitationSchema = z.object({
  templateId: z.string(),
  name: z.string().min(1),
  contentJson: z.record(z.string(), z.unknown()),
});

export const updateInvitationSchema = z.object({
  name: z.string().min(1).optional(),
  contentJson: z.record(z.string(), z.unknown()).optional(),
  isPublished: z.boolean().optional(),
});

export type CreateInvitationInput = z.infer<typeof createInvitationSchema>;
export type UpdateInvitationInput = z.infer<typeof updateInvitationSchema>;
