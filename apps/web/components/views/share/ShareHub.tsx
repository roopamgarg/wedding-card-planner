"use client";

import { useState } from "react";
import { Button, Card, Empty, Typography } from "antd";
import { SendOutlined } from "@ant-design/icons";
import { DeliveryBoard } from "./DeliveryBoard";
import { SendInviteModal } from "./SendInviteModal";

type ShareHubProps = {
  weddingId: string;
  slug: string;
  data: {
    audiences: { id: string; name: string; guestCount: number }[];
    invitations: { id: string; name: string }[];
    deliveries: { id: string; guestName: string; channel: string; status: string; updatedAt: string }[];
    hasSent: boolean;
  };
};

export function ShareHub({ weddingId, slug, data }: ShareHubProps) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <Typography.Title level={3} style={{ margin: 0, fontFamily: '"Playfair Display", serif' }}>
          Share invitations
        </Typography.Title>
        <Button type="primary" icon={<SendOutlined />} onClick={() => setModalOpen(true)}>
          Send invites
        </Button>
      </div>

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
        audiences={data.audiences}
      />
    </div>
  );
}
