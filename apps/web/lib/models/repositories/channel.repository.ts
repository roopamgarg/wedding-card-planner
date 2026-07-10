import { ChannelType, db } from "@wedding-card-planner/db";

export const channelRepository = {
  listForWedding(weddingId: string) {
    return db.linkedChannel.findMany({
      where: { weddingId },
      orderBy: { createdAt: "asc" },
    });
  },

  upsert(weddingId: string, userId: string, channelType: ChannelType, value: string) {
    return db.linkedChannel.upsert({
      where: { weddingId_channelType_value: { weddingId, channelType, value } },
      create: { weddingId, userId, channelType, value },
      update: { verified: false, verifiedAt: null },
    });
  },

  markVerified(id: string) {
    return db.linkedChannel.update({
      where: { id },
      data: { verified: true, verifiedAt: new Date() },
    });
  },

  createOtpChallenge(
    userId: string,
    channelType: ChannelType,
    hashedCode: string,
    expiresAt: Date,
    channelId?: string,
  ) {
    return db.otpChallenge.create({
      data: { userId, channelType, hashedCode, expiresAt, channelId },
    });
  },

  findLatestOtp(userId: string, channelType: ChannelType, channelId?: string) {
    return db.otpChallenge.findFirst({
      where: { userId, channelType, channelId: channelId ?? null },
      orderBy: { createdAt: "desc" },
    });
  },

  incrementOtpAttempts(id: string) {
    return db.otpChallenge.update({
      where: { id },
      data: { attempts: { increment: 1 } },
    });
  },

  deleteOtpChallenge(id: string) {
    return db.otpChallenge.delete({ where: { id } });
  },
};
