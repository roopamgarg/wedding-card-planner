"use client";

import { useState } from "react";
import { Button, Card, Empty } from "antd";
import { SendOutlined } from "@ant-design/icons";
import { DeliveryBoard } from "./DeliveryBoard";
import { SendInviteModal } from "./SendInviteModal";
import { PageContainer } from "@/components/app/PageContainer";

type ShareHubProps = {
  weddingId: string;
  slug: string;
  data: {
    audiences: { id: string; name: string; guestCount: number }[];
    invitations: { id: string; name: string; isTemplate: boolean }[];
    templates: { id: string; name: string; isTemplate: boolean }[];
    deliveries: { id: string; guestName: string; channel: string; status: string; updatedAt: string }[];
    hasSent: boolean;
  };
};

export function ShareHub({ weddingId, slug, data }: ShareHubProps) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <PageContainer
      title="Share invitations"
      subtitle="Pick your audience, personalize the message, and track delivery."
      extra={
        <Button type="primary" icon={<SendOutlined />} onClick={() => setModalOpen(true)}>
          Send invites
        </Button>
      }
    >
      {!data.hasSent && data.deliveries.length === 0 && (
        <Card style={{ marginBottom: 24 }}>
          <Empty description="Ready when you are — design an invite, pick guests, and send.">
            <Button type="primary" onClick={() => setModalOpen(true)}>
              Send first invite
            </Button>
          </Empty>
        </Card>
      )}

      <Card title="Delivery status">
        <DeliveryBoard deliveries={data.deliveries} />
      </Card>

      <SendInviteModal
        weddingId={weddingId}
        slug={slug}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        invitations={data.invitations}
        templates={data.templates}
        audiences={data.audiences}
      />
    </PageContainer>
  );
}
