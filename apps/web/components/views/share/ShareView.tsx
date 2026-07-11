"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "antd";
import { Send } from "lucide-react";
import type { GuestDTO } from "@/lib/models/repositories/guest.repository";
import type { ChannelDTO } from "@/lib/models/repositories/channel.repository";
import type { InvitationDTO } from "@/lib/models/repositories/invitation.repository";
import type { DeliveryDTO } from "@/lib/models/repositories/delivery.repository";
import SendInviteModal from "./SendInviteModal";
import DeliveryBoard from "./DeliveryBoard";

export default function ShareView({
  slug,
  guests,
  channels,
  invitations,
  deliveries,
}: {
  slug: string;
  guests: GuestDTO[];
  channels: ChannelDTO[];
  invitations: InvitationDTO[];
  deliveries: DeliveryDTO[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
        <div>
          <h1 className="font-serif text-3xl font-bold text-primary">
            Share Invitations
          </h1>
          <p className="text-charcoal-muted">
            Sending from: {channels.map((c) => c.value).join(" · ")} ·{" "}
            <Link href={`/w/${slug}/settings/channels`} className="text-primary">
              Manage channels
            </Link>
          </p>
        </div>
        <Button
          type="primary"
          size="large"
          icon={<Send size={15} />}
          data-testid="send-invites"
          onClick={() => setOpen(true)}
        >
          Send invites
        </Button>
      </div>

      <SendInviteModal
        slug={slug}
        open={open}
        onClose={() => setOpen(false)}
        guests={guests}
        channels={channels}
        invitations={invitations}
      />

      <DeliveryBoard slug={slug} deliveries={deliveries} />
    </div>
  );
}
