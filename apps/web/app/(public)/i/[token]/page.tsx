import { getPublicInvite } from "@/lib/actions/public.actions";
import { PublicInvite } from "@/components/views/public/PublicInvite";
import { AsyncBoundary } from "@/components/views/shared/AsyncBoundary";

export default async function PublicInvitePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const data = await getPublicInvite(token);

  return (
    <AsyncBoundary>
      <PublicInvite data={data} />
    </AsyncBoundary>
  );
}
