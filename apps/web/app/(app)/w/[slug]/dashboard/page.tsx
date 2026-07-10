import { dashboardActivityAction, dashboardStatsAction } from "@/lib/actions/onboarding";
import { listDeliveriesAction } from "@/lib/actions/deliveries";
import { getWeddingBySlugAction } from "@/lib/actions/weddings";
import { DashboardView } from "@/components/views/dashboard/DashboardView";
import { AsyncBoundary } from "@/components/views/shared/AsyncBoundary";

export default async function DashboardPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const wedding = await getWeddingBySlugAction(slug);
  const [stats, activity, deliveries] = await Promise.all([
    dashboardStatsAction(wedding.id),
    dashboardActivityAction(wedding.id, 5),
    listDeliveriesAction(wedding.id),
  ]);

  const data = {
    wedding: {
      setupSteps: {
        couple: true,
        events: true,
        guests: stats.guestCount > 0,
        invitation: false,
        sent: deliveries.some((d) =>
          ["sent", "delivered", "opened", "user_confirmed_sent"].includes(d.status),
        ),
      },
    },
    stats: {
      totalGuests: stats.guestCount,
      invited: stats.sentCount,
      confirmed: stats.rsvpCounts.accepted ?? 0,
      awaiting: stats.rsvpCounts.pending ?? 0,
    },
    eventsSummary: [] as { name: string; count: number }[],
    recentRsvps: activity.map((a) => ({
      guestName: a.message,
      status: a.type,
      time: a.createdAt.toISOString(),
    })),
    todos: [] as { id: string; title: string; done: boolean }[],
  };

  return (
    <AsyncBoundary>
      <DashboardView slug={slug} data={data} />
    </AsyncBoundary>
  );
}
