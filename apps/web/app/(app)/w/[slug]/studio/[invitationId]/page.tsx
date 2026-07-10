import { requireSession } from "@/lib/auth/require-session";
import { InvitationController } from "@/lib/controllers/invitation.controller";
import Editor from "@/components/views/studio/Editor";

export default async function InvitationEditorPage({
  params,
}: {
  params: Promise<{ slug: string; invitationId: string }>;
}) {
  const { slug, invitationId } = await params;
  const session = await requireSession();
  const { invitation, template } = await InvitationController.get(
    session.userId,
    slug,
    invitationId
  );
  return <Editor slug={slug} invitation={invitation} template={template} />;
}
