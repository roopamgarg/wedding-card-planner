"use client";

import Link from "next/link";
import { Button, Typography } from "antd";
import { InviteCard } from "@/components/views/studio/InviteCard";

type PublicInviteProps = {
  data: {
    couple: string;
    eventName: string;
    eventDate: string | null;
    venue: string | null;
    invitation: { title: string; body: string; accentColor: string };
    rsvpToken: string;
  };
};

export function PublicInvite({ data }: PublicInviteProps) {
  return (
    <div style={{ minHeight: "100vh", background: "#fbf9f5", padding: "48px 16px" }}>
      <div style={{ maxWidth: 520, margin: "0 auto", textAlign: "center" }}>
        <InviteCard
          couple={data.couple}
          title={data.invitation.title}
          body={data.invitation.body}
          accentColor={data.invitation.accentColor}
          eventName={data.eventName}
          eventDate={data.eventDate}
          venue={data.venue}
        />
        <div style={{ marginTop: 32 }}>
          <Link href={`/rsvp/${data.rsvpToken}`}>
            <Button type="primary" size="large">
              RSVP
            </Button>
          </Link>
        </div>
        <Typography.Paragraph type="secondary" style={{ marginTop: 24, fontSize: 12 }}>
          Secure • Private • Only invited guests can view
        </Typography.Paragraph>
      </div>
    </div>
  );
}
