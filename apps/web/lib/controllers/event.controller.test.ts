import { beforeEach, describe, expect, it, vi } from "vitest";
import { EventController } from "./event.controller";
import { EventRepository } from "@/lib/models/repositories/event.repository";
import { ActivityRepository } from "@/lib/models/repositories/activity.repository";
import { requireWeddingAccess } from "@/lib/auth/require-wedding-access";
import { DomainError } from "@/lib/errors/domain-error";

vi.mock("@/lib/models/repositories/event.repository", () => ({
  EventRepository: {
    listByWedding: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    toggleActive: vi.fn(),
    delete: vi.fn(),
    reorder: vi.fn(),
  },
}));
vi.mock("@/lib/models/repositories/activity.repository", () => ({
  ActivityRepository: { create: vi.fn() },
}));
vi.mock("@/lib/auth/require-wedding-access", () => ({
  requireWeddingAccess: vi.fn(),
}));

const repo = vi.mocked(EventRepository);
const access = vi.mocked(requireWeddingAccess);
const activity = vi.mocked(ActivityRepository);

const sampleEvent = {
  id: "ev-1",
  name: "Haldi",
  date: null,
  startTime: null,
  venue: null,
  active: true,
  sortOrder: 0,
};

describe("EventController", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    access.mockResolvedValue({ weddingId: "wed-1", role: "OWNER" });
  });

  it("create validates access, persists, and logs activity", async () => {
    repo.create.mockResolvedValue(sampleEvent);
    const event = await EventController.create("u1", "my-slug", { name: "Haldi" });
    expect(access).toHaveBeenCalledWith("my-slug", "u1");
    expect(repo.create).toHaveBeenCalledWith("wed-1", expect.objectContaining({ name: "Haldi" }));
    expect(activity.create).toHaveBeenCalledWith(
      expect.objectContaining({ type: "event.created" })
    );
    expect(event.name).toBe("Haldi");
  });

  it("create rejects invalid input before touching the repository", async () => {
    await expect(
      EventController.create("u1", "my-slug", { name: "" })
    ).rejects.toMatchObject({ code: "VALIDATION" });
    expect(repo.create).not.toHaveBeenCalled();
  });

  it("propagates authz failures without repository calls", async () => {
    access.mockRejectedValue(new DomainError("FORBIDDEN", "no"));
    await expect(EventController.list("intruder", "my-slug")).rejects.toMatchObject({
      code: "FORBIDDEN",
    });
    expect(repo.listByWedding).not.toHaveBeenCalled();
  });

  it("update throws NOT_FOUND when the event is not in this wedding", async () => {
    repo.update.mockResolvedValue(null);
    await expect(
      EventController.update("u1", "my-slug", "ghost", { name: "X" })
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
  });

  it("toggleActive logs the resulting state", async () => {
    repo.toggleActive.mockResolvedValue({ ...sampleEvent, active: false });
    await EventController.toggleActive("u1", "my-slug", "ev-1");
    expect(activity.create).toHaveBeenCalledWith(
      expect.objectContaining({ message: expect.stringContaining("deactivated") })
    );
  });

  it("reorder persists then returns the fresh list", async () => {
    repo.listByWedding.mockResolvedValue([sampleEvent]);
    const list = await EventController.reorder("u1", "my-slug", ["ev-1"]);
    expect(repo.reorder).toHaveBeenCalledWith("wed-1", ["ev-1"]);
    expect(list).toHaveLength(1);
  });
});
