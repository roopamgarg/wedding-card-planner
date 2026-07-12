import { beforeEach, describe, expect, it, vi } from "vitest";
import { createHash } from "crypto";
import { ChannelController } from "./channel.controller";
import { ChannelRepository } from "@/lib/models/repositories/channel.repository";
import { emailService } from "@/lib/services/email.service";

vi.mock("@/lib/models/repositories/channel.repository", () => ({
  ChannelRepository: {
    listForUser: vi.fn(),
    listVerifiedForUser: vi.fn(),
    findForUser: vi.fn(),
    upsertUnverified: vi.fn(),
    markVerified: vi.fn(),
    delete: vi.fn(),
    replaceChallenge: vi.fn(),
    findChallenge: vi.fn(),
    incrementAttempts: vi.fn(),
    deleteChallenge: vi.fn(),
  },
}));
vi.mock("@/lib/services/email.service", () => ({
  emailService: { sendVerification: vi.fn(async () => ({ id: "fake" })) },
}));

const repo = vi.mocked(ChannelRepository);
const email = vi.mocked(emailService);

const emailChannel = {
  id: "ch-1",
  type: "EMAIL" as const,
  value: "me@example.com",
  verified: false,
};

const hash = (code: string) =>
  createHash("sha256").update(`u1:${code}`).digest("hex");

const liveChallenge = (code: string, attempts = 0) => ({
  id: "otp-1",
  hashedCode: hash(code),
  expiresAt: new Date(Date.now() + 60_000),
  attempts,
});

describe("ChannelController", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    repo.upsertUnverified.mockResolvedValue(emailChannel);
    repo.findForUser.mockResolvedValue(emailChannel);
  });

  it("link validates email format", async () => {
    await expect(
      ChannelController.link("u1", "EMAIL", "not-an-email")
    ).rejects.toMatchObject({ code: "VALIDATION" });
  });

  it("link normalizes phone and issues a dev code for SMS outside production", async () => {
    repo.upsertUnverified.mockResolvedValue({
      ...emailChannel,
      type: "SMS",
      value: "+919876543210",
    });
    const { devCode } = await ChannelController.link("u1", "SMS", "91 98765 43210");
    expect(repo.upsertUnverified).toHaveBeenCalledWith("u1", "SMS", "+919876543210");
    expect(devCode).toMatch(/^\d{6}$/);
  });

  it("link for email sends the code via EmailService and stores only the hash", async () => {
    const { devCode } = await ChannelController.link("u1", "EMAIL", "me@example.com");
    expect(devCode).toMatch(/^\d{6}$/); // echoed outside production for e2e
    expect(email.sendVerification).toHaveBeenCalled();

    const sentCode = email.sendVerification.mock.calls[0][0].code;
    const stored = repo.replaceChallenge.mock.calls[0][0];
    expect(stored.hashedCode).not.toBe(sentCode);
    expect(stored.hashedCode).toBe(hash(sentCode));
  });

  it("verify accepts the right code and marks verified", async () => {
    repo.findChallenge.mockResolvedValue(liveChallenge("123456"));
    const channel = await ChannelController.verify("u1", "ch-1", "123456");
    expect(channel.verified).toBe(true);
    expect(repo.markVerified).toHaveBeenCalledWith("u1", "ch-1");
    expect(repo.deleteChallenge).toHaveBeenCalledWith("otp-1");
  });

  it("verify rejects a wrong code and reports attempts remaining", async () => {
    repo.findChallenge.mockResolvedValue(liveChallenge("123456"));
    repo.incrementAttempts.mockResolvedValue(1);
    await expect(
      ChannelController.verify("u1", "ch-1", "999999")
    ).rejects.toMatchObject({ message: expect.stringContaining("4 attempts") });
    expect(repo.markVerified).not.toHaveBeenCalled();
  });

  it("verify locks out after max attempts", async () => {
    repo.findChallenge.mockResolvedValue(liveChallenge("123456", 5));
    await expect(
      ChannelController.verify("u1", "ch-1", "123456")
    ).rejects.toMatchObject({ message: expect.stringContaining("Too many attempts") });
  });

  it("verify rejects an expired code", async () => {
    repo.findChallenge.mockResolvedValue({
      ...liveChallenge("123456"),
      expiresAt: new Date(Date.now() - 1000),
    });
    await expect(
      ChannelController.verify("u1", "ch-1", "123456")
    ).rejects.toMatchObject({ message: expect.stringContaining("expired") });
  });

  it("unlink blocks removing the last verified channel", async () => {
    repo.findForUser.mockResolvedValue({ ...emailChannel, verified: true });
    repo.listVerifiedForUser.mockResolvedValue([{ ...emailChannel, verified: true }]);
    await expect(ChannelController.unlink("u1", "ch-1")).rejects.toMatchObject({
      code: "CONFLICT",
    });
    expect(repo.delete).not.toHaveBeenCalled();
  });

  it("unlink allows removal when another verified channel remains", async () => {
    repo.findForUser.mockResolvedValue({ ...emailChannel, verified: true });
    repo.listVerifiedForUser.mockResolvedValue([
      { ...emailChannel, verified: true },
      { id: "ch-2", type: "SMS", value: "+911234567890", verified: true },
    ]);
    await ChannelController.unlink("u1", "ch-1");
    expect(repo.delete).toHaveBeenCalledWith("u1", "ch-1");
  });
});
