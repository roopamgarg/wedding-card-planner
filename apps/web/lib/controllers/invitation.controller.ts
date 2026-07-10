import { DomainError } from "@/lib/errors/domain-error";
import { requireWeddingAccess } from "@/lib/auth/require-wedding-access";
import {
  InvitationRepository,
  type InvitationDTO,
} from "@/lib/models/repositories/invitation.repository";
import {
  InvitationTemplateRepository,
  type TemplateDTO,
} from "@/lib/models/repositories/invitation-template.repository";
import { WeddingRepository } from "@/lib/models/repositories/wedding.repository";
import { ActivityRepository } from "@/lib/models/repositories/activity.repository";
import { invitationContentSchema } from "@/lib/validators/invitation.schema";

export const InvitationController = {
  async listTemplates(): Promise<TemplateDTO[]> {
    return InvitationTemplateRepository.list();
  },

  async listInvitations(userId: string, slug: string): Promise<InvitationDTO[]> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    return InvitationRepository.listByWedding(weddingId);
  },

  /** Creates a draft pre-filled from the wedding (couple names, date). */
  async createDraft(
    userId: string,
    slug: string,
    templateId: string
  ): Promise<InvitationDTO> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    const template = await InvitationTemplateRepository.findById(templateId);
    if (!template) throw new DomainError("NOT_FOUND", "Template not found.");

    const wedding = await WeddingRepository.findBySlug(slug);
    if (!wedding) throw new DomainError("NOT_FOUND", "Wedding not found.");

    const invitation = await InvitationRepository.create(weddingId, templateId, {
      partner1: wedding.partner1,
      partner2: wedding.partner2,
      date: wedding.date
        ? new Date(wedding.date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })
        : undefined,
    });

    await ActivityRepository.create({
      weddingId,
      type: "invitation.created",
      message: `Invitation draft started from the ${template.name}`,
    });
    return invitation;
  },

  async get(
    userId: string,
    slug: string,
    invitationId: string
  ): Promise<{ invitation: InvitationDTO; template: TemplateDTO }> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    const invitation = await InvitationRepository.findById(weddingId, invitationId);
    if (!invitation) throw new DomainError("NOT_FOUND", "Invitation not found.");
    const template = await InvitationTemplateRepository.findById(invitation.templateId);
    if (!template) throw new DomainError("NOT_FOUND", "Template not found.");
    return { invitation, template };
  },

  async updateContent(
    userId: string,
    slug: string,
    invitationId: string,
    rawContent: unknown
  ): Promise<InvitationDTO> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    const parsed = invitationContentSchema.safeParse(rawContent);
    if (!parsed.success) {
      throw new DomainError("VALIDATION", parsed.error.issues[0].message);
    }

    const existing = await InvitationRepository.findById(weddingId, invitationId);
    if (!existing) throw new DomainError("NOT_FOUND", "Invitation not found.");

    // configJson constraint: primaryColor must come from the template palette.
    if (parsed.data.primaryColor) {
      const template = await InvitationTemplateRepository.findById(existing.templateId);
      if (!template?.config.allowedColors.includes(parsed.data.primaryColor)) {
        throw new DomainError(
          "VALIDATION",
          "That color is not part of this template's palette."
        );
      }
    }

    const updated = await InvitationRepository.updateContent(
      weddingId,
      invitationId,
      parsed.data
    );
    if (!updated) throw new DomainError("NOT_FOUND", "Invitation not found.");
    return updated;
  },
};
