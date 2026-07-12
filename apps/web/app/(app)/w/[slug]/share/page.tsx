import { requireSession } from "@/lib/auth/require-session";
import { ChannelController } from "@/lib/controllers/channel.controller";
import { GuestController } from "@/lib/controllers/guest.controller";
import { InvitationController } from "@/lib/controllers/invitation.controller";
import { DeliveryController } from "@/lib/controllers/delivery.controller";
import NoChannelsGate from "@/components/views/share/NoChannelsGate";
import ShareView from "@/components/views/share/ShareView";

export default async function SharePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const session = await requireSession();
  const verified = await ChannelController.listVerified(session.userId);

  if (verified.length === 0) {
    return <NoChannelsGate slug={slug} />;
  }

  const [guests, invitations, deliveries] = await Promise.all([
    GuestController.listGuests(session.userId, slug),
    InvitationController.listInvitations(session.userId, slug),
    DeliveryController.list(session.userId, slug),
  ]);

  return (
    <ShareView
      slug={slug}
      guests={guests}
      channels={verified}
      invitations={invitations}
      deliveries={deliveries}
    />
  );
}
