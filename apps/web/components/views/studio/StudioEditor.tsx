"use client";

import { useState } from "react";
import { Button, Card, ColorPicker, Form, Input, Typography, message } from "antd";
import { updateInvitationAction } from "@/lib/actions/invitations";
import { InviteCard } from "./InviteCard";

type StudioEditorProps = {
  weddingId: string;
  slug: string;
  invitation: {
    id: string;
    title: string;
    body: string;
    accentColor: string;
  };
  coupleName?: string;
};

export function StudioEditor({ weddingId, slug, invitation, coupleName }: StudioEditorProps) {
  const [preview, setPreview] = useState(invitation);
  const [saving, setSaving] = useState(false);
  const [form] = Form.useForm();

  async function onSave(values: { title: string; body: string; accentColor: string }) {
    setSaving(true);
    try {
      await updateInvitationAction(weddingId, invitation.id, {
        contentJson: {
          title: values.title,
          body: values.body,
          accentColor: values.accentColor,
        },
      });
      setPreview({ ...invitation, ...values });
      message.success("Invitation saved");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <Typography.Title level={3} style={{ fontFamily: '"Playfair Display", serif', marginBottom: 24 }}>
        Customize invitation
      </Typography.Title>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "start" }}>
        <Card>
          <Form
            form={form}
            layout="vertical"
            initialValues={invitation}
            onValuesChange={(_, all) => setPreview({ ...invitation, ...all })}
            onFinish={onSave}
          >
            <Form.Item name="title" label="Headline" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
            <Form.Item name="body" label="Message" rules={[{ required: true }]}>
              <Input.TextArea rows={4} />
            </Form.Item>
            <Form.Item name="accentColor" label="Accent color" getValueFromEvent={(c) => c.toHexString()}>
              <ColorPicker showText />
            </Form.Item>
            <Button type="primary" htmlType="submit" loading={saving}>
              Save changes
            </Button>
          </Form>
        </Card>
        <Card title="Preview">
          <InviteCard
            title={preview.title}
            body={preview.body}
            accentColor={preview.accentColor}
            couple={coupleName}
          />
        </Card>
      </div>
    </div>
  );
}
