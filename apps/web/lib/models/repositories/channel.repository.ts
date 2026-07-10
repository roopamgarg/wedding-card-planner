import { prisma, type ChannelType } from "@wedding-card-planner/db";

export type ChannelDTO = {
  id: string;
  type: ChannelType;
  value: string;
  verified: boolean;
};

export type OtpChallengeDTO = {
  id: string;
  hashedCode: string;
  expiresAt: Date;
  attempts: number;
};

const channelSelect = { id: true, type: true, value: true, verified: true } as const;

export const ChannelRepository = {
  async listForUser(userId: string): Promise<ChannelDTO[]> {
    return prisma.linkedChannel.findMany({
      where: { userId },
      orderBy: { createdAt: "asc" },
      select: channelSelect,
    });
  },

  async listVerifiedForUser(userId: string): Promise<ChannelDTO[]> {
    return prisma.linkedChannel.findMany({
      where: { userId, verified: true },
      orderBy: { createdAt: "asc" },
      select: channelSelect,
    });
  },

  async findForUser(userId: string, channelId: string): Promise<ChannelDTO | null> {
    return prisma.linkedChannel.findFirst({
      where: { id: channelId, userId },
      select: channelSelect,
    });
  },

  async upsertUnverified(
    userId: string,
    type: ChannelType,
    value: string
  ): Promise<ChannelDTO> {
    return prisma.linkedChannel.upsert({
      where: { userId_type_value: { userId, type, value } },
      create: { userId, type, value },
      update: { verified: false },
      select: channelSelect,
    });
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
