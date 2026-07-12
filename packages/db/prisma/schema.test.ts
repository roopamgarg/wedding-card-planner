import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { PrismaClient } from "@prisma/client";

// Runs against the disposable test database (docker compose db-test).
const prisma = new PrismaClient({
  datasources: {
    db: {
      url:
        process.env.TEST_DATABASE_URL ??
        "postgresql://invitee:invitee@localhost:5433/invitee_test",
    },
  },
});

describe("schema", () => {
  beforeAll(async () => {
    await prisma.wedding.deleteMany();
    await prisma.user.deleteMany();
  });

  afterAll(async () => {
    await prisma.wedding.deleteMany();
    await prisma.user.deleteMany();
    await prisma.$disconnect();
  });

  it("round-trips a user with a wedding, events, and circles", async () => {
    await prisma.user.create({
      data: {
        id: "test-user-1",
        name: "Test Couple",
        email: "couple@example.com",
      },
    });

    const wedding = await prisma.wedding.create({
      data: {
        slug: "priya-and-rahul",
        partner1: "Priya",
        partner2: "Rahul",
        ownerId: "test-user-1",
        events: {
          create: [
            { name: "Haldi", sortOrder: 0 },
            { name: "Wedding", sortOrder: 1 },
          ],
        },
        circles: { create: [{ name: "Family" }, { name: "Friends" }] },
      },
      include: { events: true, circles: true },
    });

    expect(wedding.events).toHaveLength(2);
    expect(wedding.circles).toHaveLength(2);

    const found = await prisma.wedding.findUnique({
      where: { slug: "priya-and-rahul" },
    });
    expect(found?.partner1).toBe("Priya");
  });

  it("enforces unique wedding slugs", async () => {
    await expect(
      prisma.wedding.create({
        data: {
          slug: "priya-and-rahul",
          partner1: "X",
          partner2: "Y",
          ownerId: "test-user-1",
        },
      })
    ).rejects.toThrow();
  });

  it("cascades wedding deletion to events and circles", async () => {
    await prisma.wedding.delete({ where: { slug: "priya-and-rahul" } });
    expect(await prisma.event.count()).toBe(0);
    expect(await prisma.guestCircle.count()).toBe(0);
  });
});
