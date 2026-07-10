import { listDeliveriesAction } from "@/lib/actions/deliveries";
import { listGuestsAction } from "@/lib/actions/guests";
import { listInvitationsAction, listTemplatesAction } from "@/lib/actions/invitations";
import { getWeddingBySlugAction } from "@/lib/actions/weddings";
import { ShareHub } from "@/components/views/share/ShareHub";
import { AsyncBoundary } from "@/components/views/shared/AsyncBoundary";

export default async function SharePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const wedding = await getWeddingBySlugAction(slug);
  const [deliveries, invitations, guests, templates] = await Promise.all([
    listDeliveriesAction(wedding.id),
    listInvitationsAction(wedding.id),
    listGuestsAction(wedding.id),
    listTemplatesAction(),
  ]);

  const data = {
    audiences: guests.map((g) => ({ id: g.id, name: g.name, guestCount: 1 })),
    invitations: invitations.map((i) => ({ id: i.id, name: i.name, isTemplate: false as const })),
    templates: templates.map((t) => ({ id: t.id, name: t.name, isTemplate: true as const })),
    deliveries: deliveries.map((d) => ({
      id: d.id,
      guestName: d.guest.name,
      channel: d.channel,
      status: d.status,
      updatedAt: d.updatedAt.toISOString(),
    })),
    hasSent: deliveries.some((d) =>
      ["sent", "delivered", "opened", "user_confirmed_sent"].includes(d.status),
    ),
  };

  return (
    <AsyncBoundary>
      <ShareHub weddingId={wedding.id} slug={slug} data={data} />
    </AsyncBoundary>
  );
}
