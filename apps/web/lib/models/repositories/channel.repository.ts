import { prisma, type ChannelType } from "@wedding-card-planner/db";

export type ChannelDTO = {
  id: string;
  type: ChannelType;
  value: string;
  verified: boolean;
  /** True when the channel sends via the WhatsApp Business Cloud API. */
  businessConnected: boolean;
};

export type WhatsAppConnection = {
  phoneNumberId: string;
  encryptedToken: string;
};

export type OtpChallengeDTO = {
  id: string;
  hashedCode: string;
  expiresAt: Date;
  attempts: number;
};

const channelSelect = {
  id: true,
  type: true,
  value: true,
  verified: true,
  providerData: true,
} as const;

type ChannelRow = {
  id: string;
  type: ChannelType;
  value: string;
  verified: boolean;
  providerData: unknown;
};

function toDTO(row: ChannelRow): ChannelDTO {
  return {
    id: row.id,
    type: row.type,
    value: row.value,
    verified: row.verified,
    businessConnected: row.providerData != null,
  };
}

export const ChannelRepository = {
  async listForUser(userId: string): Promise<ChannelDTO[]> {
    const rows = await prisma.linkedChannel.findMany({
      where: { userId },
      orderBy: { createdAt: "asc" },
      select: channelSelect,
    });
    return rows.map(toDTO);
  },

  async listVerifiedForUser(userId: string): Promise<ChannelDTO[]> {
    const rows = await prisma.linkedChannel.findMany({
      where: { userId, verified: true },
      orderBy: { createdAt: "asc" },
      select: channelSelect,
    });
    return rows.map(toDTO);
  },

  async findForUser(userId: string, channelId: string): Promise<ChannelDTO | null> {
    const row = await prisma.linkedChannel.findFirst({
      where: { id: channelId, userId },
      select: channelSelect,
    });
    return row ? toDTO(row) : null;
  },

  /** INV-069: stores a Cloud API connection (verified — Meta proved ownership). */
  async connectWhatsAppBusiness(
    userId: string,
    input: {
      displayPhone: string;
      wabaId: string;
      phoneNumberId: string;
      encryptedToken: string;
    }
  ): Promise<ChannelDTO> {
    const row = await prisma.linkedChannel.upsert({
      where: {
        userId_type_value: { userId, type: "WHATSAPP", value: input.displayPhone },
      },
      create: {
        userId,
        type: "WHATSAPP",
        value: input.displayPhone,
        verified: true,
        providerData: { wabaId: input.wabaId, phoneNumberId: input.phoneNumberId },
        encryptedToken: input.encryptedToken,
      },
      update: {
        verified: true,
        providerData: { wabaId: input.wabaId, phoneNumberId: input.phoneNumberId },
        encryptedToken: input.encryptedToken,
      },
      select: channelSelect,
    });
    return toDTO(row);
  },

  /** Send credentials for a business-connected channel (token stays encrypted). */
  async findWhatsAppConnection(
    userId: string,
    channelId: string
  ): Promise<WhatsAppConnection | null> {
    const row = await prisma.linkedChannel.findFirst({
      where: { id: channelId, userId, type: "WHATSAPP" },
      select: { providerData: true, encryptedToken: true },
    });
    const data = row?.providerData as { phoneNumberId?: string } | null;
    if (!data?.phoneNumberId || !row?.encryptedToken) return null;
    return { phoneNumberId: data.phoneNumberId, encryptedToken: row.encryptedToken };
  },

  /** Token expiry/revocation → channel needs re-connecting. */
  async markUnverified(channelId: string): Promise<void> {
    await prisma.linkedChannel.updateMany({
      where: { id: channelId },
      data: { verified: false },
    });
  },

  async upsertUnverified(
    userId: string,
    type: ChannelType,
    value: string
  ): Promise<ChannelDTO> {
    const row = await prisma.linkedChannel.upsert({
      where: { userId_type_value: { userId, type, value } },
      create: { userId, type, value },
      update: { verified: false },
      select: channelSelect,
    });
    return toDTO(row);
  },

  async markVerified(userId: string, channelId: string): Promise<boolean> {
    const result = await prisma.linkedChannel.updateMany({
      where: { id: channelId, userId },
      data: { verified: true },
    });
    return result.count > 0;
  },

  async delete(userId: string, channelId: string): Promise<boolean> {
    const result = await prisma.linkedChannel.deleteMany({
      where: { id: channelId, userId },
    });
    return result.count > 0;
  },

  // ---------- OTP challenges (keyed on userId + channelType) ----------

  async replaceChallenge(input: {
    userId: string;
    channelType: ChannelType;
    hashedCode: string;
    expiresAt: Date;
  }): Promise<void> {
    await prisma.$transaction([
      prisma.otpChallenge.deleteMany({
        where: { userId: input.userId, channelType: input.channelType },
      }),
      prisma.otpChallenge.create({ data: { ...input, attempts: 0 } }),
    ]);
  },

  async findChallenge(
    userId: string,
    channelType: ChannelType
  ): Promise<OtpChallengeDTO | null> {
    return prisma.otpChallenge.findFirst({
      where: { userId, channelType },
      select: { id: true, hashedCode: true, expiresAt: true, attempts: true },
    });
  },

  async incrementAttempts(challengeId: string): Promise<number> {
    const challenge = await prisma.otpChallenge.update({
      where: { id: challengeId },
      data: { attempts: { increment: 1 } },
      select: { attempts: true },
    });
    return challenge.attempts;
  },

  async deleteChallenge(challengeId: string): Promise<void> {
    await prisma.otpChallenge.deleteMany({ where: { id: challengeId } });
  },
};
