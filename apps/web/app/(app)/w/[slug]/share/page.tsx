import Link from "next/link";
import { Button } from "antd";
import { requireSession } from "@/lib/auth/require-session";
import { ChannelController } from "@/lib/controllers/channel.controller";
import NoChannelsGate from "@/components/views/share/NoChannelsGate";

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

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-primary mb-1">
        Share Invitations
      </h1>
      <p className="text-charcoal-muted mb-6">
        Sending from: {verified.map((c) => c.value).join(" · ")}
      </p>
      {/* Send flow (SendInviteModal) lands in INV-044. */}
      <Button type="primary" size="large" data-testid="send-invites">
        Send invites
      </Button>
      <p className="mt-4 text-sm text-charcoal-muted">
        <Link href={`/w/${slug}/settings/channels`} className="text-primary">
          Manage channels
        </Link>
      </p>
    </div>
  );
}
