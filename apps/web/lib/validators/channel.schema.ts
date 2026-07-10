import { ChannelType } from "@wedding-card-planner/db";
import { z } from "zod";

export const linkChannelSchema = z.object({
  channelType: z.nativeEnum(ChannelType),
  value: z.string().min(1),
});

export const verifyOtpSchema = z.object({
  channelType: z.nativeEnum(ChannelType),
  code: z.string().length(6),
  channelId: z.string().optional(),
});

export type LinkChannelInput = z.infer<typeof linkChannelSchema>;
export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;
