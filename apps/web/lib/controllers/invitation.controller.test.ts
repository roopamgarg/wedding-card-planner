import { beforeEach, describe, expect, it, vi } from "vitest";
import { InvitationController } from "./invitation.controller";
import { InvitationRepository } from "@/lib/models/repositories/invitation.repository";
import { InvitationTemplateRepository } from "@/lib/models/repositories/invitation-template.repository";
import { WeddingRepository } from "@/lib/models/repositories/wedding.repository";
import { requireWeddingAccess } from "@/lib/auth/require-wedding-access";

vi.mock("@/lib/models/repositories/invitation.repository", () => ({
  InvitationRepository: {
    listByWedding: vi.fn(),
    findById: vi.fn(),
    create: vi.fn(),
    updateContent: vi.fn(),
    updateStatus: vi.fn(),
  },
}));
vi.mock("@/lib/models/repositories/invitation-template.repository", () => ({
  InvitationTemplateRepository: { list: vi.fn(), findById: vi.fn() },
}));
vi.mock("@/lib/models/repositories/wedding.repository", () => ({
  WeddingRepository: { findBySlug: vi.fn() },
}));
vi.mock("@/lib/models/repositories/activity.repository", () => ({
  ActivityRepository: { create: vi.fn() },
}));
vi.mock("@/lib/auth/require-wedding-access", () => ({
  requireWeddingAccess: vi.fn(),
}));

const invitations = vi.mocked(InvitationRepository);
const templates = vi.mocked(InvitationTemplateRepository);
const weddings = vi.mocked(WeddingRepository);
const access = vi.mocked(requireWeddingAccess);

const template = {
  id: "t1",
  slug: "wedding",
  name: "Wedding Theme",
  description: null,
  previewUrl: "/wedding_invite.png",
  config: {
    colors: { primary: "#800020", background: "#fbf9f5", accent: "#cca730" },
    allowedColors: ["#800020", "#570013"],
  },
};

const draft = {
  id: "inv-1",
  templateId: "t1",
  status: "DRAFT" as const,
  content: { partner1: "Priya", partner2: "Rahul" },
  updatedAt: new Date(),
};

describe("InvitationController", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    access.mockResolvedValue({ weddingId: "wed-1", role: "OWNER" });
    templates.findById.mockResolvedValue(template);
    invitations.findById.mockResolvedValue(draft);
    invitations.updateContent.mockResolvedValue(draft);
  });

  it("createDraft pre-fills content from the wedding", async () => {
    weddings.findBySlug.mockResolvedValue({
      id: "wed-1",
      slug: "s",
      partner1: "Priya",
      partner2: "Rahul",
      date: null,
      themeId: null,
    });
    invitations.create.mockResolvedValue(draft);

    await InvitationController.createDraft("u1", "s", "t1");
    expect(invitations.create).toHaveBeenCalledWith("wed-1", "t1", {
      partner1: "Priya",
      partner2: "Rahul",
      date: undefined,
    });
  });

  it("createDraft rejects an unknown template", async () => {
    templates.findById.mockResolvedValue(null);
    await expect(
      InvitationController.createDraft("u1", "s", "ghost")
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
  });

  it("updateContent accepts a palette color", async () => {
    await InvitationController.updateContent("u1", "s", "inv-1", {
      partner1: "Priya",
      partner2: "Rahul",
      primaryColor: "#570013",
    });
    expect(invitations.updateContent).toHaveBeenCalled();
  });

  it("updateContent rejects a color outside the template palette", async () => {
    await expect(
      InvitationController.updateContent("u1", "s", "inv-1", {
        partner1: "Priya",
        partner2: "Rahul",
        primaryColor: "#00ff00",
      })
    ).rejects.toMatchObject({
      code: "VALIDATION",
      message: expect.stringContaining("palette"),
    });
    expect(invitations.updateContent).not.toHaveBeenCalled();
  });

  it("updateContent rejects structurally invalid content", async () => {
    await expect(
      InvitationController.updateContent("u1", "s", "inv-1", { partner1: "" })
    ).rejects.toMatchObject({ code: "VALIDATION" });
  });
});
