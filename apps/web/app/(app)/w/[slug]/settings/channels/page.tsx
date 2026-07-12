import { requireSession } from "@/lib/auth/require-session";
import { ChannelController } from "@/lib/controllers/channel.controller";
import ChannelCard from "@/components/views/channels/ChannelCard";

export default async function ChannelsSettingsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const session = await requireSession();
  const channels = await ChannelController.list(session.userId);

  const byType = (type: "WHATSAPP" | "SMS" | "EMAIL") =>
    channels.find((c) => c.type === type) ?? null;

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-primary mb-1">
        Sender Channels
      </h1>
      <p className="text-charcoal-muted mb-8">
        Link how you&apos;ll send invites — guests reply directly to you.
      </p>
      <div className="grid md:grid-cols-3 gap-5 max-w-4xl">
        <ChannelCard slug={slug} type="WHATSAPP" channel={byType("WHATSAPP")} />
        <ChannelCard slug={slug} type="SMS" channel={byType("SMS")} />
        <ChannelCard slug={slug} type="EMAIL" channel={byType("EMAIL")} />
      </div>
    </div>
  );
}
