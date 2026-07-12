"use client";

import Link from "next/link";
import { Button, Empty } from "antd";

// INV-042: share hub is gated until at least one verified sender channel exists.
export default function NoChannelsGate({ slug }: { slug: string }) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Empty
        description={
          <div className="max-w-sm">
            <p className="font-serif text-xl text-charcoal font-bold mb-1">
              Link a channel to start sending
            </p>
            <p className="text-charcoal-muted">
              Invites go out from your own WhatsApp, SMS, or email. Link at
              least one to continue.
            </p>
          </div>
        }
      >
        <Button type="primary" size="large" disabled data-testid="send-invites">
          Send invites
        </Button>
        <div className="mt-3">
          <Link href={`/w/${slug}/settings/channels`}>
            <Button type="link">Link a channel →</Button>
          </Link>
        </div>
      </Empty>
    </div>
  );
}
