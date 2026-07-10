import bcrypt from "bcryptjs";
import { ChannelType } from "@wedding-card-planner/db";
import { DomainError } from "@/lib/errors/domain-error";
import { channelRepository } from "@/lib/models/repositories/channel.repository";
import { emailService } from "@/lib/services";
import {
  linkChannelSchema,
  verifyOtpSchema,
  type LinkChannelInput,
  type VerifyOtpInput,
} from "@/lib/validators/channel.schema";

const OTP_TTL_MS = 10 * 60 * 1000;
const MAX_OTP_ATTEMPTS = 5;

function generateOtp(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export const channelController = {
  list(weddingId: string) {
    return channelRepository.listForWedding(weddingId);
  },

  async sendOtp(userId: string, weddingId: string, input: LinkChannelInput) {
    const { channelType, value } = linkChannelSchema.parse(input);
    const channel = await channelRepository.upsert(weddingId, userId, channelType, value);
    const code = generateOtp();
    const hashedCode = await bcrypt.hash(code, 10);

    await channelRepository.createOtpChallenge(
      userId,
      channelType,
      hashedCode,
      new Date(Date.now() + OTP_TTL_MS),
      channel.id,
    );

    if (channelType === ChannelType.EMAIL) {
      await emailService.sendVerification(value, code);
    }
    // ponytail: SMS/WhatsApp OTP delivery deferred; upgrade via Twilio when added

    return { channelId: channel.id, expiresIn: OTP_TTL_MS / 1000 };
  },

  async verifyOtp(userId: string, weddingId: string, input: VerifyOtpInput) {
    const { channelType, code, channelId } = verifyOtpSchema.parse(input);
    const challenge = await channelRepository.findLatestOtp(userId, channelType, channelId);

    if (!challenge || challenge.expiresAt < new Date()) {
      throw new DomainError("OTP_EXPIRED", "Verification code expired");
    }
    if (challenge.attempts >= MAX_OTP_ATTEMPTS) {
      throw new DomainError("OTP_LOCKED", "Too many failed attempts");
    }

    const valid = await bcrypt.compare(code, challenge.hashedCode);
    if (!valid) {
      await channelRepository.incrementOtpAttempts(challenge.id);
      throw new DomainError("OTP_INVALID", "Invalid verification code");
    }

    await channelRepository.deleteOtpChallenge(challenge.id);

    const channels = await channelRepository.listForWedding(weddingId);
    const channel = channels.find(
      (c) => c.channelType === channelType && (channelId ? c.id === channelId : !c.verified),
    );
    if (!channel) throw new DomainError("NOT_FOUND", "Channel not found");

    return channelRepository.markVerified(channel.id);
  },
};
