import { afterAll, describe, expect, it } from "vitest";
import { PrismaClient } from "@prisma/client";
import { seedTemplates, TEMPLATES } from "./seed";

const prisma = new PrismaClient({
  datasources: {
    db: {
      url:
        process.env.TEST_DATABASE_URL ??
        "postgresql://invitee:invitee@localhost:5433/invitee_test",
    },
  },
});

describe("template seed", () => {
  afterAll(() => prisma.$disconnect());

  it("is idempotent — running twice yields exactly the four templates", async () => {
    await seedTemplates(prisma);
    await seedTemplates(prisma);

    const templates = await prisma.invitationTemplate.findMany();
    expect(templates).toHaveLength(TEMPLATES.length);
    expect(templates.map((t) => t.slug).sort()).toEqual(
      ["haldi", "reception", "sangeet", "wedding"]
    );
  });

  it("stores the editable-color constraints in configJson", async () => {
    const wedding = await prisma.invitationTemplate.findUnique({
      where: { slug: "wedding" },
    });
    const config = wedding?.configJson as { allowedColors: string[] };
    expect(config.allowedColors).toContain("#800020");
  });
});
