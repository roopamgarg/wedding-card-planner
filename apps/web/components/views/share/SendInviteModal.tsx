"use client";

import { useState } from "react";
import { Button, Form, Modal, Select, Typography } from "antd";
import Link from "next/link";
import { sendInvitesAction } from "@/lib/actions/deliveries";
import { getOrCreateFromTemplateAction } from "@/lib/actions/invitations";
import { ChannelType } from "@wedding-card-planner/db";

type DesignOption = { id: string; name: string; isTemplate: boolean };

type SendInviteModalProps = {
  weddingId: string;
  slug: string;
  open: boolean;
  onClose: () => void;
  invitations: DesignOption[];
  templates: DesignOption[];
  audiences: { id: string; name: string; guestCount: number }[];
};

const CHANNEL_OPTIONS = [
  { value: ChannelType.EMAIL, label: "Email" },
  { value: ChannelType.SMS, label: "SMS" },
  { value: ChannelType.WHATSAPP, label: "WhatsApp link" },
];

export function SendInviteModal({
  weddingId,
  slug,
  open,
  onClose,
  invitations,
  templates,
  audiences,
}: SendInviteModalProps) {
  const [form] = Form.useForm();
  const [sending, setSending] = useState(false);

  const designOptions =
    invitations.length > 0
      ? invitations
      : templates;

  async function onFinish(values: { designId: string; audienceId: string; channel: ChannelType }) {
    setSending(true);
    try {
      const picked = designOptions.find((d) => d.id === values.designId);
      if (!picked) return;

      const invitation =
        picked.isTemplate || invitations.length === 0
          ? await getOrCreateFromTemplateAction(weddingId, picked.id)
          : { id: picked.id };

      await sendInvitesAction(weddingId, {
        invitationId: invitation.id,
        guestIds: [values.audienceId],
        channel: values.channel,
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

      {designOptions.length === 0 ? (
        <Typography.Paragraph>
          No invitation designs yet.{" "}
          <Link href={`/w/${slug}/studio`}>Create one in Studio</Link> first.
        </Typography.Paragraph>
      ) : (
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item name="designId" label="Invitation" rules={[{ required: true, message: "Pick a design" }]}>
            <Select
              options={designOptions.map((d) => ({
                value: d.id,
                label: invitations.length === 0 ? `${d.name} (template)` : d.name,
              }))}
              placeholder="Select design"
            />
          </Form.Item>
          <Form.Item name="audienceId" label="Guest" rules={[{ required: true, message: "Pick a guest" }]}>
            <Select
              options={audiences.map((a) => ({ value: a.id, label: a.name }))}
              placeholder={audiences.length === 0 ? "Add guests first" : "Who receives this?"}
              disabled={audiences.length === 0}
            />
          </Form.Item>
          <Form.Item name="channel" label="Channel" rules={[{ required: true }]} initialValue={ChannelType.EMAIL}>
            <Select options={CHANNEL_OPTIONS} />
          </Form.Item>
          <Button type="primary" htmlType="submit" block loading={sending} disabled={audiences.length === 0}>
            Queue send
          </Button>
        </Form>
      )}
    </Modal>
  );
}
