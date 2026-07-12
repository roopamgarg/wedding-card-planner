import { beforeEach, describe, expect, it, vi } from "vitest";
import { GuestController } from "./guest.controller";
import { GuestRepository } from "@/lib/models/repositories/guest.repository";
import { GuestCircleRepository } from "@/lib/models/repositories/guest-circle.repository";
import { ActivityRepository } from "@/lib/models/repositories/activity.repository";
import { requireWeddingAccess } from "@/lib/auth/require-wedding-access";

vi.mock("@/lib/models/repositories/guest.repository", () => ({
  GuestRepository: {
    listByWedding: vi.fn(),
    create: vi.fn(),
    bulkCreate: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
    setEventAccess: vi.fn(),
  },
}));
vi.mock("@/lib/models/repositories/guest-circle.repository", () => ({
  GuestCircleRepository: {
    listByWedding: vi.fn(),
    create: vi.fn(),
    rename: vi.fn(),
    countGuests: vi.fn(),
    delete: vi.fn(),
  },
}));
vi.mock("@/lib/models/repositories/activity.repository", () => ({
  ActivityRepository: { create: vi.fn() },
}));
vi.mock("@/lib/auth/require-wedding-access", () => ({
  requireWeddingAccess: vi.fn(),
}));

const guests = vi.mocked(GuestRepository);
const circles = vi.mocked(GuestCircleRepository);
const access = vi.mocked(requireWeddingAccess);
const activity = vi.mocked(ActivityRepository);

const sampleGuest = {
  id: "g1",
  name: "Asha",
  phone: null,
  email: null,
  circleId: null,
  circleName: null,
  eventIds: [],
};

describe("GuestController", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    access.mockResolvedValue({ weddingId: "wed-1", role: "OWNER" });
  });

  it("createGuest validates, persists, and logs activity", async () => {
    guests.create.mockResolvedValue(sampleGuest);
    const guest = await GuestController.createGuest("u1", "slug", { name: "Asha" });
    expect(guest.name).toBe("Asha");
    expect(activity.create).toHaveBeenCalledWith(
      expect.objectContaining({ type: "guest.added" })
    );
  });

  it("createGuest rejects an invalid phone", async () => {
    await expect(
      GuestController.createGuest("u1", "slug", { name: "Asha", phone: "abc" })
    ).rejects.toMatchObject({ code: "VALIDATION" });
  });

  it("deleteCircle refuses when the circle still has guests", async () => {
    circles.countGuests.mockResolvedValue(3);
    await expect(
      GuestController.deleteCircle("u1", "slug", "c1")
    ).rejects.toMatchObject({ code: "CONFLICT" });
    expect(circles.delete).not.toHaveBeenCalled();
  });

  it("deleteCircle removes an empty circle", async () => {
    circles.countGuests.mockResolvedValue(0);
    await GuestController.deleteCircle("u1", "slug", "c1");
    expect(circles.delete).toHaveBeenCalledWith("wed-1", "c1");
  });

  it("bulkAddGuests returns the created count", async () => {
    guests.bulkCreate.mockResolvedValue(2);
    const count = await GuestController.bulkAddGuests("u1", "slug", [
      { name: "A" },
      { name: "B" },
    ]);
    expect(count).toBe(2);
  });

  it("toggleEventAccess surfaces NOT_FOUND for foreign rows", async () => {
    guests.setEventAccess.mockResolvedValue(null);
    await expect(
      GuestController.toggleEventAccess("u1", "slug", "ghost", "ev", true)
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
  });

  it("toggleEventAccess returns the new cell state", async () => {
    guests.setEventAccess.mockResolvedValue(true);
    await expect(
      GuestController.toggleEventAccess("u1", "slug", "g1", "ev", true)
    ).resolves.toBe(true);
  });
});
