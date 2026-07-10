import { listTemplatesAction } from "@/lib/actions/invitations";
import { StudioGallery } from "@/components/views/studio/StudioGallery";
import { AsyncBoundary } from "@/components/views/shared/AsyncBoundary";

export default async function StudioPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const templates = await listTemplatesAction();

  return (
    <AsyncBoundary>
      <StudioGallery
        slug={slug}
        templates={templates.map((t) => ({
          id: t.id,
          name: t.name,
          thumbnailUrl: t.previewUrl,
          category: t.slug,
        }))}
      />
    </AsyncBoundary>
  );
}
