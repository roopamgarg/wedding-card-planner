import { requireSession } from "@/lib/auth/require-session";
import { RsvpController } from "@/lib/controllers/rsvp.controller";
import RsvpDashboardView from "@/components/views/rsvp/RsvpDashboardView";

export default async function RsvpPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const session = await requireSession();
  const dashboard = await RsvpController.dashboard(session.userId, slug);
  return <RsvpDashboardView dashboard={dashboard} />;
}
