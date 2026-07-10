import { afterAll, beforeAll, describe, expect, it } from "vitest";

// Repository integration tests run against the disposable test database
// (docker compose db-test). DATABASE_URL is overridden before the prisma
// singleton is imported.
process.env.DATABASE_URL =
  process.env.TEST_DATABASE_URL ??
  "postgresql://invitee:invitee@localhost:5433/invitee_test";

const { prisma } = await import("@wedding-card-planner/db");
const { ActivityRepository } = await import("./activity.repository");
const { WeddingMemberRepository } = await import("./wedding-member.repository");
const { WeddingRepository } = await import("./wedding.repository");

describe("repositories (integration)", () => {
  beforeAll(async () => {
    await prisma.wedding.deleteMany();
    await prisma.user.deleteMany();
    await prisma.user.createMany({
      data: [
        { id: "owner-1", name: "Owner", email: "owner-1@test.dev" },
        { id: "planner-1", name: "Planner", email: "planner-1@test.dev" },
        { id: "stranger-1", name: "Stranger", email: "stranger-1@test.dev" },
      ],
    });
    await prisma.wedding.create({
      data: {
        id: "wed-1",
        slug: "repo-test-wedding",
        partner1: "A",
        partner2: "B",
        ownerId: "owner-1",
        members: { create: { userId: "planner-1", role: "CO_PLANNER" } },
      },
    });
    await prisma.wedding.create({
      data: {
        id: "wed-2",
        slug: "other-wedding",
        partner1: "C",
        partner2: "D",
        ownerId: "stranger-1",
      },
    });
  });

  afterAll(async () => {
    await prisma.wedding.deleteMany();
    await prisma.user.deleteMany();
    await prisma.$disconnect();
  });

  describe("ActivityRepository", () => {
    it("creates and lists newest-first, scoped to the wedding", async () => {
      await ActivityRepository.create({
        weddingId: "wed-1",
        type: "guest.added",
        message: "Asha added to Family",
      });
      await ActivityRepository.create({
        weddingId: "wed-1",
        type: "invite.sent",
        message: "Invite sent to Asha",
      });
      await ActivityRepository.create({
        weddingId: "wed-2",
        type: "guest.added",
        message: "Other wedding activity",
      });

      const list = await ActivityRepository.listByWedding("wed-1");
      expect(list).toHaveLength(2);
      expect(list[0].type).toBe("invite.sent");
      expect(list.every((a) => !a.message.includes("Other"))).toBe(true);
    });

    it("respects the limit", async () => {
      const list = await ActivityRepository.listByWedding("wed-1", 1);
      expect(list).toHaveLength(1);
    });
  });

  describe("WeddingRepository", () => {
    it("creates a wedding with events and default circles atomically", async () => {
      const slug = await WeddingRepository.generateUniqueSlug("Asha", "Vikram");
      const wedding = await WeddingRepository.create({
        slug,
        partner1: "Asha",
        partner2: "Vikram",
        ownerId: "owner-1",
        eventNames: ["Haldi", "Wedding"],
      });
      expect(wedding.slug).toBe("asha-and-vikram");

      const full = await prisma.wedding.findUnique({
        where: { slug: wedding.slug },
        include: { events: true, circles: true },
      });
      expect(full?.events.map((e) => e.name)).toEqual(["Haldi", "Wedding"]);
      expect(full?.circles.map((c) => c.name).sort()).toEqual([
        "Family",
        "Friends",
        "Office",
      ]);
    });

    it("dedupes slugs for identical couple names", async () => {
      const slug2 = await WeddingRepository.generateUniqueSlug("Asha", "Vikram");
      expect(slug2).toBe("asha-and-vikram-2");
    });

    it("findBySlug returns the DTO, listForUser scopes to member/owner", async () => {
      const found = await WeddingRepository.findBySlug("asha-and-vikram");
      expect(found?.partner1).toBe("Asha");

      const forOwner = await WeddingRepository.listForUser("owner-1");
      expect(forOwner.map((w) => w.slug)).toContain("asha-and-vikram");

      const forPlanner = await WeddingRepository.listForUser("planner-1");
      expect(forPlanner.map((w) => w.slug)).toContain("repo-test-wedding");
      expect(forPlanner.map((w) => w.slug)).not.toContain("asha-and-vikram");
    });
  });

  describe("WeddingMemberRepository", () => {
    it("resolves the owner without a member row", async () => {
      const m = await WeddingMemberRepository.findMembership(
        "repo-test-wedding",
        "owner-1"
      );
      expect(m).toEqual({ weddingId: "wed-1", role: "OWNER" });
    });

    it("resolves an explicit co-planner", async () => {
      const m = await WeddingMemberRepository.findMembership(
        "repo-test-wedding",
        "planner-1"
      );
      expect(m).toEqual({ weddingId: "wed-1", role: "CO_PLANNER" });
    });

    it("returns null for non-members and unknown slugs", async () => {
      expect(
        await WeddingMemberRepository.findMembership(
          "repo-test-wedding",
          "stranger-1"
        )
      ).toBeNull();
      expect(
        await WeddingMemberRepository.findMembership("ghost", "owner-1")
      ).toBeNull();
    });
  });
});
