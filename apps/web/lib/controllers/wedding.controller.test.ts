import { beforeEach, describe, expect, it, vi } from "vitest";
import { WeddingController } from "./wedding.controller";
import { WeddingRepository } from "@/lib/models/repositories/wedding.repository";
import { ActivityRepository } from "@/lib/models/repositories/activity.repository";
import { DomainError } from "@/lib/errors/domain-error";

vi.mock("@/lib/models/repositories/wedding.repository", () => ({
  WeddingRepository: {
    generateUniqueSlug: vi.fn(),
    create: vi.fn(),
    listForUser: vi.fn(),
  },
}));
vi.mock("@/lib/models/repositories/activity.repository", () => ({
  ActivityRepository: { create: vi.fn() },
}));

const repo = vi.mocked(WeddingRepository);
const activity = vi.mocked(ActivityRepository);

const validInput = {
  partner1: "Priya",
  partner2: "Rahul",
  events: ["Haldi", "Wedding"],
};

describe("WeddingController.create", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    repo.generateUniqueSlug.mockResolvedValue("priya-and-rahul");
    repo.create.mockResolvedValue({
      id: "wed-1",
      slug: "priya-and-rahul",
      partner1: "Priya",
      partner2: "Rahul",
      date: null,
      themeId: null,
    });
  });

  it("creates the wedding with events and returns the slug", async () => {
    const result = await WeddingController.create("user-1", validInput);
    expect(result).toEqual({ slug: "priya-and-rahul" });
    expect(repo.create).toHaveBeenCalledWith(
      expect.objectContaining({
        ownerId: "user-1",
        slug: "priya-and-rahul",
        eventNames: ["Haldi", "Wedding"],
      })
    );
  });

  it("logs a wedding.created activity", async () => {
    await WeddingController.create("user-1", validInput);
    expect(activity.create).toHaveBeenCalledWith(
      expect.objectContaining({ weddingId: "wed-1", type: "wedding.created" })
    );
  });

  it("rejects invalid input with a VALIDATION DomainError", async () => {
    await expect(
      WeddingController.create("user-1", { partner1: "", partner2: "R", events: [] })
    ).rejects.toMatchObject({ code: "VALIDATION" });
    expect(repo.create).not.toHaveBeenCalled();
  });

  it("accepts an empty events list (deferred events, INV-063)", async () => {
    await WeddingController.create("user-1", { ...validInput, events: [] });
    expect(repo.create).toHaveBeenCalledWith(
      expect.objectContaining({ eventNames: [] })
    );
  });

  it("still rejects structurally bad input", async () => {
    await expect(
      WeddingController.create("user-1", { partner1: "P" })
    ).rejects.toThrow(DomainError);
  });
});
