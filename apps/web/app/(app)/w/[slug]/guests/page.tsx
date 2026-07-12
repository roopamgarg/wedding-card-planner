import { requireSession } from "@/lib/auth/require-session";
import { GuestController } from "@/lib/controllers/guest.controller";
import GuestsView from "@/components/views/guests/GuestsView";

export default async function GuestsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const session = await requireSession();
  const [guests, circles] = await Promise.all([
    GuestController.listGuests(session.userId, slug),
    GuestController.listCircles(session.userId, slug),
  ]);
  return <GuestsView slug={slug} initialGuests={guests} circles={circles} />;
}
