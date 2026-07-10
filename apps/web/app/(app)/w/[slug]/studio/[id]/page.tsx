import { listInvitationsAction } from "@/lib/actions/invitations";
import { getWeddingBySlugAction } from "@/lib/actions/weddings";
import { StudioEditor } from "@/components/views/studio/StudioEditor";
import { AsyncBoundary } from "@/components/views/shared/AsyncBoundary";

export default async function StudioEditorPage({
  params,
}: {
  params: Promise<{ slug: string; id: string }>;
}) {
  const { slug, id } = await params;
  const wedding = await getWeddingBySlugAction(slug);
  const invitations = await listInvitationsAction(wedding.id);
  const invitation = invitations.find((i) => i.id === id || i.templateId === id);

  const content = (invitation?.contentJson ?? {}) as {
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
          id: invitation?.id ?? id,
          title: content.title ?? "You're Invited",
          body: content.body ?? "We joyfully invite you to celebrate with us.",
          accentColor: content.accentColor ?? "#800020",
        }}
        coupleName={`${wedding.partner1} & ${wedding.partner2}`}
      />
    </AsyncBoundary>
  );
}
