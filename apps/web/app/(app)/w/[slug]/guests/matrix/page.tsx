import { requireSession } from "@/lib/auth/require-session";
import { GuestController } from "@/lib/controllers/guest.controller";
import { EventController } from "@/lib/controllers/event.controller";
import AccessMatrix from "@/components/views/guests/AccessMatrix";

export default async function AccessMatrixPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const session = await requireSession();
  const [guests, events] = await Promise.all([
    GuestController.listGuests(session.userId, slug),
    EventController.list(session.userId, slug),
  ]);
  return <AccessMatrix slug={slug} initialGuests={guests} events={events} />;
}
