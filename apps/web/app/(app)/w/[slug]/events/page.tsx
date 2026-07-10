import { requireSession } from "@/lib/auth/require-session";
import { EventController } from "@/lib/controllers/event.controller";
import EventsView from "@/components/views/events/EventsView";

export default async function EventsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const session = await requireSession();
  const events = await EventController.list(session.userId, slug);
  return <EventsView slug={slug} initialEvents={events} />;
}
