import { getOrCreateFromTemplateAction, listInvitationsAction, listTemplatesAction } from "@/lib/actions/invitations";
import { getWeddingBySlugAction } from "@/lib/actions/weddings";
import { StudioEditor } from "@/components/views/studio/StudioEditor";
import { AsyncBoundary } from "@/components/views/shared/AsyncBoundary";
import { redirect } from "next/navigation";

export default async function StudioEditorPage({
  params,
}: {
  params: Promise<{ slug: string; id: string }>;
}) {
  const { slug, id } = await params;
  const wedding = await getWeddingBySlugAction(slug);

  let invitation = (await listInvitationsAction(wedding.id)).find((i) => i.id === id);

  if (!invitation) {
    const templates = await listTemplatesAction();
    if (templates.some((t) => t.id === id)) {
      invitation = await getOrCreateFromTemplateAction(wedding.id, id);
      redirect(`/w/${slug}/studio/${invitation.id}`);
    }
    redirect(`/w/${slug}/studio`);
  }

  const content = (invitation.contentJson ?? {}) as {
    title?: string;
    body?: string;
    accentColor?: string;
  };

  return (
    <AsyncBoundary>
      <StudioEditor
        weddingId={wedding.id}
        slug={slug}
        invitation={{
          id: invitation.id,
          title: content.title ?? "You're Invited",
          body: content.body ?? "We joyfully invite you to celebrate with us.",
          accentColor: content.accentColor ?? "#800020",
        }}
        coupleName={`${wedding.partner1} & ${wedding.partner2}`}
      />
    </AsyncBoundary>
  );
}
