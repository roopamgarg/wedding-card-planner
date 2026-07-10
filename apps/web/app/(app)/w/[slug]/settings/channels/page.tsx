import { listChannelsAction } from "@/lib/actions/channels";
import { getWeddingBySlugAction } from "@/lib/actions/weddings";
import { ChannelSettings } from "@/components/views/channels/ChannelSettings";
import { AsyncBoundary } from "@/components/views/shared/AsyncBoundary";
import { ChannelType } from "@wedding-card-planner/db";

export default async function ChannelSettingsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const wedding = await getWeddingBySlugAction(slug);
  const channels = await listChannelsAction(wedding.id);

  const byType = Object.fromEntries(channels.map((c) => [c.channelType, c]));

  const settings = {
    email: {
      linked: byType[ChannelType.EMAIL]?.verified ?? false,
      address: byType[ChannelType.EMAIL]?.value ?? null,
    },
    sms: {
      linked: byType[ChannelType.SMS]?.verified ?? false,
      phone: byType[ChannelType.SMS]?.value ?? null,
    },
    whatsapp: {
      linked: byType[ChannelType.WHATSAPP]?.verified ?? false,
      phone: byType[ChannelType.WHATSAPP]?.value ?? null,
    },
  };

  return (
    <AsyncBoundary>
      <ChannelSettings weddingId={wedding.id} slug={slug} settings={settings} />
    </AsyncBoundary>
  );
}
