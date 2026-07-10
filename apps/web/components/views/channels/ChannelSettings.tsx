"use client";

import { useState } from "react";
import { Button, Card, Form, Input, Space, Tag, Typography, message } from "antd";
import { MailOutlined, MessageOutlined, WhatsAppOutlined } from "@ant-design/icons";
import { linkChannelAction, verifyChannelOtpAction } from "@/lib/actions/channels";
import { ChannelType } from "@wedding-card-planner/db";

type ChannelSettingsProps = {
  weddingId: string;
  slug: string;
  settings: {
    email: { linked: boolean; address: string | null };
    sms: { linked: boolean; phone: string | null };
    whatsapp: { linked: boolean; phone: string | null };
  };
};

const CHANNELS = [
  { key: "email" as const, type: ChannelType.EMAIL, label: "Email", icon: MailOutlined, placeholder: "you@example.com" },
  { key: "sms" as const, type: ChannelType.SMS, label: "SMS", icon: MessageOutlined, placeholder: "+91 98765 43210" },
  { key: "whatsapp" as const, type: ChannelType.WHATSAPP, label: "WhatsApp", icon: WhatsAppOutlined, placeholder: "+91 98765 43210" },
];

export function ChannelSettings({ weddingId, slug, settings }: ChannelSettingsProps) {
  const [otpChannel, setOtpChannel] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleLink(channel: (typeof CHANNELS)[number], value: string) {
    setLoading(true);
    try {
      const result = await linkChannelAction(weddingId, { channelType: channel.type, value });
      if (result) {
        setOtpChannel(channel.key);
        message.info("Verification code sent");
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleVerify(channel: (typeof CHANNELS)[number], code: string) {
    setLoading(true);
    try {
      await verifyChannelOtpAction(weddingId, { channelType: channel.type, code });
      message.success("Channel verified");
      setOtpChannel(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <Typography.Title level={3} style={{ fontFamily: '"Playfair Display", serif', marginBottom: 8 }}>
        Delivery channels
      </Typography.Title>
      <Typography.Paragraph type="secondary" style={{ marginBottom: 24 }}>
        Link the channels you will use to send invitations. Verify each before sending.
      </Typography.Paragraph>

      <Space direction="vertical" size={16} style={{ width: "100%" }}>
        {CHANNELS.map((ch) => {
          const linked = settings[ch.key].linked;
          const Icon = ch.icon;
          return (
            <Card
              key={ch.key}
              title={
                <Space>
                  <Icon />
                  {ch.label}
                  {linked && <Tag color="green">Verified</Tag>}
                </Space>
              }
            >
              <Form
                layout="inline"
                onFinish={(v) =>
                  otpChannel === ch.key ? handleVerify(ch, v.code) : handleLink(ch, v.value)
                }
              >
                {otpChannel === ch.key ? (
                  <Form.Item name="code" rules={[{ required: true }]}>
                    <Input placeholder="Enter OTP" style={{ width: 160 }} />
                  </Form.Item>
                ) : (
                  <Form.Item name="value" rules={[{ required: true }]}>
                    <Input placeholder={ch.placeholder} style={{ width: 240 }} disabled={linked} />
                  </Form.Item>
                )}
                <Button type="primary" htmlType="submit" loading={loading} disabled={linked && otpChannel !== ch.key}>
                  {otpChannel === ch.key ? "Verify" : linked ? "Linked" : "Link & verify"}
                </Button>
              </Form>
            </Card>
          );
        })}
      </Space>
    </div>
  );
}
