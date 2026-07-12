import { beforeEach, describe, expect, it, vi } from "vitest";
import { requireWeddingAccess } from "./require-wedding-access";
import { WeddingMemberRepository } from "@/lib/models/repositories/wedding-member.repository";
import { DomainError } from "@/lib/errors/domain-error";

vi.mock("@/lib/models/repositories/wedding-member.repository", () => ({
  WeddingMemberRepository: { findMembership: vi.fn() },
}));

const findMembership = vi.mocked(WeddingMemberRepository.findMembership);

describe("requireWeddingAccess", () => {
  beforeEach(() => findMembership.mockReset());

  it("grants an owner", async () => {
    findMembership.mockResolvedValue({ weddingId: "w1", role: "OWNER" });
    await expect(requireWeddingAccess("slug", "u1")).resolves.toEqual({
      weddingId: "w1",
      role: "OWNER",
    });
  });

  it("grants a co-planner at default minRole", async () => {
    findMembership.mockResolvedValue({ weddingId: "w1", role: "CO_PLANNER" });
    await expect(requireWeddingAccess("slug", "u2")).resolves.toMatchObject({
      role: "CO_PLANNER",
    });
  });

  it("denies a non-member", async () => {
    findMembership.mockResolvedValue(null);
    await expect(requireWeddingAccess("slug", "stranger")).rejects.toThrow(
      DomainError
    );
  });

  it("denies a co-planner when OWNER is required", async () => {
    findMembership.mockResolvedValue({ weddingId: "w1", role: "CO_PLANNER" });
    await expect(
      requireWeddingAccess("slug", "u2", "OWNER")
    ).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("treats a missing wedding the same as no access", async () => {
    findMembership.mockResolvedValue(null);
    await expect(requireWeddingAccess("ghost", "u1")).rejects.toMatchObject({
      code: "FORBIDDEN",
    });
  });
});
