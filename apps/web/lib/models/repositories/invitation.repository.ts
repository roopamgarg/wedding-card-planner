import { prisma, type InvitationStatus } from "@wedding-card-planner/db";
import type { InvitationContent } from "@/lib/validators/invitation.schema";

export type InvitationDTO = {
  id: string;
  templateId: string;
  status: InvitationStatus;
  content: InvitationContent;
  updatedAt: Date;
};

const invitationSelect = {
  id: true,
  templateId: true,
  status: true,
  contentJson: true,
  updatedAt: true,
} as const;

type InvitationRow = {
  id: string;
  templateId: string;
  status: InvitationStatus;
  contentJson: unknown;
  updatedAt: Date;
};

function toDTO(row: InvitationRow): InvitationDTO {
  return {
    id: row.id,
    templateId: row.templateId,
    status: row.status,
    content: row.contentJson as InvitationContent,
    updatedAt: row.updatedAt,
  };
}

export const InvitationRepository = {
  async listByWedding(weddingId: string): Promise<InvitationDTO[]> {
    const rows = await prisma.invitation.findMany({
      where: { weddingId },
      orderBy: { updatedAt: "desc" },
      select: invitationSelect,
    });
    return rows.map(toDTO);
  },

  async findById(weddingId: string, id: string): Promise<InvitationDTO | null> {
    const row = await prisma.invitation.findFirst({
      where: { id, weddingId },
      select: invitationSelect,
    });
    return row ? toDTO(row) : null;
  },

  async create(
    weddingId: string,
    templateId: string,
    content: InvitationContent
  ): Promise<InvitationDTO> {
    const row = await prisma.invitation.create({
      data: { weddingId, templateId, contentJson: content },
      select: invitationSelect,
    });
    return toDTO(row);
  },

  async updateContent(
    weddingId: string,
    id: string,
    content: InvitationContent
  ): Promise<InvitationDTO | null> {
    const result = await prisma.invitation.updateMany({
      where: { id, weddingId },
      data: { contentJson: content },
    });
    if (result.count === 0) return null;
    return this.findById(weddingId, id);
  },

  async updateStatus(
    weddingId: string,
    id: string,
    status: InvitationStatus
  ): Promise<boolean> {
    const result = await prisma.invitation.updateMany({
      where: { id, weddingId },
      data: { status },
    });
    return result.count > 0;
  },
};
