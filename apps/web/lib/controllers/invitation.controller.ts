import { DomainError } from "@/lib/errors/domain-error";
import { activityRepository } from "@/lib/models/repositories/activity.repository";
import { invitationRepository } from "@/lib/models/repositories/invitation.repository";
import {
  createInvitationSchema,
  updateInvitationSchema,
  type CreateInvitationInput,
  type UpdateInvitationInput,
} from "@/lib/validators/invitation.schema";

export const invitationController = {
  listTemplates() {
    return invitationRepository.listTemplates();
  },

  async list(weddingId: string) {
    return invitationRepository.listForWedding(weddingId);
  },

  async getOrCreateFromTemplate(weddingId: string, templateId: string) {
    const existing = await invitationRepository.findByWeddingAndTemplate(weddingId, templateId);
    if (existing) return existing;

    const template = await invitationRepository.findTemplateById(templateId);
    if (!template) throw new DomainError("NOT_FOUND", "Template not found");

    const config = template.configJson as Record<string, unknown>;
    const invitation = await invitationRepository.create(weddingId, {
      name: template.name,
      templateId,
      contentJson: {
        title: "You're Invited",
        body: "We joyfully invite you to celebrate with us.",
        accentColor: (config.primaryColor as string) ?? "#800020",
      },
    });
    await activityRepository.create(
      weddingId,
      "invitation.created",
      `Invitation "${invitation.name}" created from template`,
    );
    const full = await invitationRepository.findById(invitation.id);
    if (!full) throw new DomainError("INTERNAL", "Failed to load invitation");
    return full;
  },

  async create(weddingId: string, input: CreateInvitationInput) {
    const data = createInvitationSchema.parse(input);
    const template = await invitationRepository.findTemplateById(data.templateId);
    if (!template) throw new DomainError("NOT_FOUND", "Template not found");

    const invitation = await invitationRepository.create(weddingId, {
      name: data.name,
      contentJson: data.contentJson as import("@wedding-card-planner/db").Prisma.InputJsonValue,
      templateId: data.templateId,
    });
    await activityRepository.create(
      weddingId,
      "invitation.created",
      `Invitation "${invitation.name}" created`,
    );
    return invitation;
  },

  async update(weddingId: string, invitationId: string, input: UpdateInvitationInput) {
    const data = updateInvitationSchema.parse(input);
    const invitation = await invitationRepository.findById(invitationId);
    if (!invitation || invitation.weddingId !== weddingId) {
      throw new DomainError("NOT_FOUND", "Invitation not found");
    }
    return invitationRepository.update(invitationId, {
      ...data,
      contentJson: data.contentJson as import("@wedding-card-planner/db").Prisma.InputJsonValue | undefined,
    });
  },

  async delete(weddingId: string, invitationId: string) {
    const invitation = await invitationRepository.findById(invitationId);
    if (!invitation || invitation.weddingId !== weddingId) {
      throw new DomainError("NOT_FOUND", "Invitation not found");
    }
    await invitationRepository.delete(invitationId);
    await activityRepository.create(
      weddingId,
      "invitation.deleted",
      `Invitation "${invitation.name}" deleted`,
    );
  },
};
