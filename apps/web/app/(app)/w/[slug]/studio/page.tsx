import { requireSession } from "@/lib/auth/require-session";
import { InvitationController } from "@/lib/controllers/invitation.controller";
import TemplateGalleryView from "@/components/views/studio/TemplateGalleryView";

export default async function StudioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const session = await requireSession();
  const [templates, invitations] = await Promise.all([
    InvitationController.listTemplates(),
    InvitationController.listInvitations(session.userId, slug),
  ]);
  return (
    <TemplateGalleryView slug={slug} templates={templates} invitations={invitations} />
  );
}
