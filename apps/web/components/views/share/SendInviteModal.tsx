"use client";

import { useState } from "react";
import { Button, Form, Modal, Select, Typography } from "antd";
import { sendInvitesAction } from "@/lib/actions/deliveries";
import { ChannelType } from "@wedding-card-planner/db";

type SendInviteModalProps = {
  weddingId: string;
  slug: string;
  open: boolean;
  onClose: () => void;
  invitations: { id: string; name: string }[];
  audiences: { id: string; name: string; guestCount: number }[];
};

export function SendInviteModal({ weddingId, slug, open, onClose, invitations, audiences }: SendInviteModalProps) {
  const [form] = Form.useForm();
  const [sending, setSending] = useState(false);

  async function onFinish(values: { invitationId: string; audienceId: string; channel: string }) {
    setSending(true);
    try {
      await sendInvitesAction(weddingId, {
        invitationId: values.invitationId,
        guestIds: [values.audienceId],
        channel: values.channel as ChannelType,
      });
      onClose();
      form.resetFields();
    } finally {
      setSending(false);
    }
  }

  return (
    <Modal title="Send invitations" open={open} onCancel={onClose} footer={null} destroyOnClose>
      <Typography.Paragraph type="secondary">
        Choose design, audience, and channel. Guests receive a personal link.
      </Typography.Paragraph>
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item name="invitationId" label="Invitation" rules={[{ required: true }]}>
          <Select
            options={invitations.map((i) => ({ value: i.id, label: i.name }))}
            placeholder="Select design"
          />
        </Form.Item>
        <Form.Item name="audienceId" label="Audience" rules={[{ required: true }]}>
          <Select
            options={audiences.map((a) => ({ value: a.id, label: `${a.name} (${a.guestCount})` }))}
            placeholder="Who receives this?"
          />
        </Form.Item>
        <Form.Item name="channel" label="Channel" rules={[{ required: true }]} initialValue="email">
          <Select
            options={[
              { value: "email", label: "Email" },
              { value: "sms", label: "SMS" },
              { value: "whatsapp", label: "WhatsApp link" },
            ]}
          />
        </Form.Item>
        <Button type="primary" htmlType="submit" block loading={sending}>
          Queue send
        </Button>
      </Form>
    </Modal>
  );
}
