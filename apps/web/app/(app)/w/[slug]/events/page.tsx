import { listEventsAction } from "@/lib/actions/events";
import { getWeddingBySlugAction } from "@/lib/actions/weddings";
import { EventsView } from "@/components/views/events/EventsView";
import { AsyncBoundary } from "@/components/views/shared/AsyncBoundary";

export default async function EventsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const wedding = await getWeddingBySlugAction(slug);
  const events = await listEventsAction(wedding.id);

  return (
    <AsyncBoundary>
      <EventsView
        weddingId={wedding.id}
        slug={slug}
        events={events.map((e) => ({
          id: e.id,
          name: e.name,
          date: e.date?.toISOString() ?? null,
          venue: e.venue,
          guestCount: 0,
          isActive: e.isActive,
        }))}
      />
    </AsyncBoundary>
  );
}
