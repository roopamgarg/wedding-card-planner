import { beforeEach, describe, expect, it, vi } from "vitest";
import { TodoController } from "./todo.controller";
import { TodoRepository } from "@/lib/models/repositories/todo.repository";
import { requireWeddingAccess } from "@/lib/auth/require-wedding-access";

vi.mock("@/lib/models/repositories/todo.repository", () => ({
  TodoRepository: {
    listByWedding: vi.fn(),
    create: vi.fn(),
    toggleDone: vi.fn(),
    delete: vi.fn(),
  },
}));
vi.mock("@/lib/auth/require-wedding-access", () => ({
  requireWeddingAccess: vi.fn(),
}));

const repo = vi.mocked(TodoRepository);
const access = vi.mocked(requireWeddingAccess);

describe("TodoController", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    access.mockResolvedValue({ weddingId: "wed-1", role: "OWNER" });
  });

  it("creates with default medium priority", async () => {
    repo.create.mockResolvedValue({
      id: "t1",
      title: "Book caterer",
      priority: 2,
      dueDate: null,
      done: false,
    });
    await TodoController.create("u1", "s", { title: "Book caterer" });
    expect(repo.create).toHaveBeenCalledWith(
      "wed-1",
      expect.objectContaining({ title: "Book caterer", priority: 2 })
    );
  });

  it("rejects an empty title and an out-of-range priority", async () => {
    await expect(
      TodoController.create("u1", "s", { title: "  " })
    ).rejects.toMatchObject({ code: "VALIDATION" });
    await expect(
      TodoController.create("u1", "s", { title: "x", priority: 9 })
    ).rejects.toMatchObject({ code: "VALIDATION" });
  });

  it("toggle and delete surface NOT_FOUND for foreign rows", async () => {
    repo.toggleDone.mockResolvedValue(null);
    await expect(TodoController.toggleDone("u1", "s", "ghost")).rejects.toMatchObject({
      code: "NOT_FOUND",
    });
    repo.delete.mockResolvedValue(false);
    await expect(TodoController.delete("u1", "s", "ghost")).rejects.toMatchObject({
      code: "NOT_FOUND",
    });
  });
});
