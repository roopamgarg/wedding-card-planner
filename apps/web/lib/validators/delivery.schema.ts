import { ChannelType } from "@wedding-card-planner/db";
import { z } from "zod";

export const sendInvitesSchema = z.object({
  invitationId: z.string(),
  guestIds: z.array(z.string()).min(1),
  channel: z.nativeEnum(ChannelType),
  senderChannelId: z.string().optional(),
  message: z.string().optional(),
});

export const updateDeliveryStatusSchema = z.object({
  deliveryId: z.string(),
  status: z.enum([
    "queued",
    "sent",
    "delivered",
    "opened",
    "link_ready",
    "user_confirmed_sent",
    "failed",
  ]),
});

export type SendInvitesInput = z.infer<typeof sendInvitesSchema>;
export type UpdateDeliveryStatusInput = z.infer<typeof updateDeliveryStatusSchema>;
