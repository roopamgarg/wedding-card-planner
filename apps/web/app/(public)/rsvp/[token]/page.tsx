import { getPublicRsvp } from "@/lib/actions/public.actions";
import { PublicRsvpForm } from "@/components/views/public/PublicRsvpForm";
import { AsyncBoundary } from "@/components/views/shared/AsyncBoundary";

export default async function PublicRsvpPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const data = await getPublicRsvp(token);

  return (
    <AsyncBoundary>
      <PublicRsvpForm token={token} data={data} />
    </AsyncBoundary>
  );
}
