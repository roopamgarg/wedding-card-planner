import { describe, expect, it } from "vitest";

process.env.DATABASE_URL ??= "postgresql://test:test@localhost:5432/test";

describe("@wedding-card-planner/db", () => {
  it("exports a PrismaClient singleton", async () => {
    const first = await import("./index");
    const second = await import("./index");
    expect(first.prisma).toBeDefined();
    expect(second.prisma).toBe(first.prisma);
  });
});
