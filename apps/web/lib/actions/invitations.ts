"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireSession } from "@/lib/auth/require-session";
import { InvitationController } from "@/lib/controllers/invitation.controller";

export async function startInvitationDraft(slug: string, templateId: string) {
  const session = await requireSession();
  const invitation = await InvitationController.createDraft(
    session.userId,
    slug,
    templateId
  );
  redirect(`/w/${slug}/studio/${invitation.id}`);
}

export async function saveInvitationContent(
  slug: string,
  invitationId: string,
  content: unknown
) {
  const session = await requireSession();
  const invitation = await InvitationController.updateContent(
    session.userId,
    slug,
    invitationId,
    content
  );
  revalidatePath(`/w/${slug}/studio/${invitationId}`);
  return invitation;
}
