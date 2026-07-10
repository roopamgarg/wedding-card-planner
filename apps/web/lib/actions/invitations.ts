"use server";

import { requireWeddingAccess } from "@/lib/auth/require-wedding-access";
import { invitationController } from "@/lib/controllers/invitation.controller";
import type { CreateInvitationInput, UpdateInvitationInput } from "@/lib/validators/invitation.schema";

export async function listTemplatesAction() {
  return invitationController.listTemplates();
}

export async function listInvitationsAction(weddingId: string) {
  await requireWeddingAccess(weddingId);
  return invitationController.list(weddingId);
}

export async function getOrCreateFromTemplateAction(weddingId: string, templateId: string) {
  await requireWeddingAccess(weddingId);
  return invitationController.getOrCreateFromTemplate(weddingId, templateId);
}

export async function createInvitationAction(weddingId: string, input: CreateInvitationInput) {
  await requireWeddingAccess(weddingId);
  return invitationController.create(weddingId, input);
}

export async function updateInvitationAction(
  weddingId: string,
  invitationId: string,
  input: UpdateInvitationInput,
) {
  await requireWeddingAccess(weddingId);
  return invitationController.update(weddingId, invitationId, input);
}

export async function deleteInvitationAction(weddingId: string, invitationId: string) {
  await requireWeddingAccess(weddingId);
  return invitationController.delete(weddingId, invitationId);
}
