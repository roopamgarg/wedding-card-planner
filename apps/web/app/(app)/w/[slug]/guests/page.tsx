import { listEventsAction } from "@/lib/actions/events";
import {
  listCirclesAction,
  listEventAccessAction,
  listGuestsAction,
} from "@/lib/actions/guests";
import { getWeddingBySlugAction } from "@/lib/actions/weddings";
import { GuestsView } from "@/components/views/guests/GuestsView";
import { AsyncBoundary } from "@/components/views/shared/AsyncBoundary";

export default async function GuestsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const wedding = await getWeddingBySlugAction(slug);
  const [guests, circles, accessRows, events] = await Promise.all([
    listGuestsAction(wedding.id),
    listCirclesAction(wedding.id),
    listEventAccessAction(wedding.id),
    listEventsAction(wedding.id),
  ]);

  const data = {
    guests: guests.map((g) => ({
      id: g.id,
      name: g.name,
      email: g.email,
      phone: g.phone,
      circle: g.circle?.name ?? null,
      rsvpStatus: "pending",
    })),
    circles: circles.map((c) => ({ id: c.id, name: c.name, count: c._count.guests })),
    events: events.map((e) => ({ id: e.id, name: e.name })),
    accessMatrix: guests.map((g) => ({
      guestId: g.id,
      guestName: g.name,
      events: Object.fromEntries(
        events.map((e) => {
          const row = accessRows.find((r) => r.guestId === g.id && r.eventId === e.id);
          return [e.id, row?.hasAccess ?? false];
        }),
      ),
    })),
  };

  return (
    <AsyncBoundary>
      <GuestsView weddingId={wedding.id} slug={slug} data={data} />
    </AsyncBoundary>
  );
}
