import { listRsvpsAction, rsvpStatsAction } from "@/lib/actions/rsvp";
import { getWeddingBySlugAction } from "@/lib/actions/weddings";
import { RsvpDashboard } from "@/components/views/rsvp/RsvpDashboard";
import { AsyncBoundary } from "@/components/views/shared/AsyncBoundary";

export default async function RsvpPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const wedding = await getWeddingBySlugAction(slug);
  const [statsRows, responses] = await Promise.all([
    rsvpStatsAction(wedding.id),
    listRsvpsAction(wedding.id),
  ]);

  const summary = Object.fromEntries(statsRows.map((s) => [s.status, s._count.status])) as Record<
    string,
    number
  >;

  const data = {
    summary: {
      pending: summary.pending ?? 0,
      accepted: summary.accepted ?? 0,
      declined: summary.declined ?? 0,
      maybe: summary.maybe ?? 0,
    },
    responses: responses.map((r) => ({
      id: r.id,
      guestName: r.guest.name,
      status: r.status,
      eventName: r.eventId ?? "All events",
      respondedAt: r.respondedAt?.toISOString() ?? null,
    })),
  };

  return (
    <AsyncBoundary>
      <RsvpDashboard data={data} />
    </AsyncBoundary>
  );
}
