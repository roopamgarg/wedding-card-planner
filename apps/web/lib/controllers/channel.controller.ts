import { createHash, randomInt } from "crypto";
import type { ChannelType } from "@wedding-card-planner/db";
import { DomainError } from "@/lib/errors/domain-error";
import {
  ChannelRepository,
  type ChannelDTO,
} from "@/lib/models/repositories/channel.repository";
import { emailService } from "@/lib/services/email.service";
import { whatsappService } from "@/lib/services/whatsapp.service";
import { encryptToken } from "@/lib/services/token-crypto";
import { normalizePhone } from "@/lib/services/phone";
import { ServiceError } from "@/lib/services/errors";

const OTP_TTL_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 5;

function hashCode(code: string, userId: string): string {
  return createHash("sha256").update(`${userId}:${code}`).digest("hex");
}

async function issueChallenge(
  userId: string,
  type: ChannelType,
  value: string
): Promise<string | undefined> {
  const code = String(randomInt(100000, 1000000));
  await ChannelRepository.replaceChallenge({
    userId,
    channelType: type,
    hashedCode: hashCode(code, userId),
    expiresAt: new Date(Date.now() + OTP_TTL_MS),
  });

  if (type === "EMAIL") {
    await emailService.sendVerification({ to: value, code });
  } else if (process.env.NODE_ENV === "production") {
    // ponytail: no Twilio in MVP — production SMS/WhatsApp OTP needs INV-038.
    console.warn(`OTP for ${type} channels has no delivery provider in production yet`);
  }
  // Outside production every code is echoed so flows stay e2e-drivable.
  return process.env.NODE_ENV !== "production" ? code : undefined;
}

export const ChannelController = {
  async list(userId: string): Promise<ChannelDTO[]> {
    return ChannelRepository.listForUser(userId);
  },

  async listVerified(userId: string): Promise<ChannelDTO[]> {
    return ChannelRepository.listVerifiedForUser(userId);
  },

  /** Links (or relinks) a channel and issues a verification code. */
  async link(
    userId: string,
    type: ChannelType,
    rawValue: string
  ): Promise<{ channel: ChannelDTO; devCode?: string }> {
    let value = rawValue.trim();
    if (type === "EMAIL") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        throw new DomainError("VALIDATION", "Enter a valid email address.");
      }
    } else {
      try {
        value = normalizePhone(value);
      } catch (error) {
        if (error instanceof ServiceError) {
          throw new DomainError("VALIDATION", "Enter a valid phone number.");
        }
        throw error;
      }
    }

    const channel = await ChannelRepository.upsertUnverified(userId, type, value);
    const devCode = await issueChallenge(userId, type, value);
    return { channel, devCode };
  },

  async resendCode(userId: string, channelId: string): Promise<{ devCode?: string }> {
    const channel = await ChannelRepository.findForUser(userId, channelId);
    if (!channel) throw new DomainError("NOT_FOUND", "Channel not found.");
    const devCode = await issueChallenge(userId, channel.type, channel.value);
    return { devCode };
  },

  async verify(userId: string, channelId: string, code: string): Promise<ChannelDTO> {
    const channel = await ChannelRepository.findForUser(userId, channelId);
    if (!channel) throw new DomainError("NOT_FOUND", "Channel not found.");

    const challenge = await ChannelRepository.findChallenge(userId, channel.type);
    if (!challenge) {
      throw new DomainError("VALIDATION", "Request a new code first.");
    }
    if (challenge.expiresAt < new Date()) {
      throw new DomainError("VALIDATION", "That code expired — request a new one.");
    }
    if (challenge.attempts >= MAX_ATTEMPTS) {
      throw new DomainError(
        "VALIDATION",
        "Too many attempts — request a new code."
      );
    }
    if (challenge.hashedCode !== hashCode(code.trim(), userId)) {
      const attempts = await ChannelRepository.incrementAttempts(challenge.id);
      const left = Math.max(0, MAX_ATTEMPTS - attempts);
      throw new DomainError(
        "VALIDATION",
        left > 0
          ? `That code didn't match — ${left} attempts remaining.`
          : "Too many attempts — request a new code."
      );
    }

    await ChannelRepository.deleteChallenge(challenge.id);
    await ChannelRepository.markVerified(userId, channelId);
    return { ...channel, verified: true };
  },

  /** INV-069: Embedded Signup completion — code exchange + encrypted storage. */
  async connectWhatsAppBusiness(
    userId: string,
    code: string
  ): Promise<ChannelDTO> {
    const connection = await whatsappService.exchangeSignupCode(code);
    return ChannelRepository.connectWhatsAppBusiness(userId, {
      displayPhone: connection.displayPhone,
      wabaId: connection.wabaId,
      phoneNumberId: connection.phoneNumberId,
      encryptedToken: encryptToken(connection.accessToken),
    });
  },

  async unlink(userId: string, channelId: string): Promise<void> {
    const channel = await ChannelRepository.findForUser(userId, channelId);
    if (!channel) throw new DomainError("NOT_FOUND", "Channel not found.");

    if (channel.verified) {
      const verified = await ChannelRepository.listVerifiedForUser(userId);
      if (verified.length === 1) {
        throw new DomainError(
          "CONFLICT",
          "This is your only sending channel — link another before disconnecting it."
        );
      }
    }
    await ChannelRepository.delete(userId, channelId);
  },
};
