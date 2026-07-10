"use client";

import { useState } from "react";
import { Button, Card, Checkbox, Form, Input, Radio, Typography, message } from "antd";
import { submitPublicRsvp } from "@/lib/actions/public.actions";

type PublicRsvpFormProps = {
  token: string;
  data: {
    guestName: string;
    events: { id: string; name: string; selected: boolean }[];
    currentStatus: string;
  };
};

export function PublicRsvpForm({ token, data }: PublicRsvpFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm();

  async function onFinish(values: { status: string; eventIds: string[]; message?: string }) {
    setSubmitting(true);
    try {
      await submitPublicRsvp(token, values);
      message.success("Thank you — your response was recorded.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: "#fbf9f5", padding: "48px 16px" }}>
      <Card style={{ maxWidth: 480, margin: "0 auto" }}>
        <Typography.Title level={3} style={{ fontFamily: '"Playfair Display", serif' }}>
          RSVP
        </Typography.Title>
        <Typography.Paragraph>Hi {data.guestName}, let us know if you can join.</Typography.Paragraph>

        <Form
          form={form}
          layout="vertical"
          initialValues={{ status: data.currentStatus, eventIds: data.events.filter((e) => e.selected).map((e) => e.id) }}
          onFinish={onFinish}
        >
          <Form.Item name="status" label="Your response" rules={[{ required: true }]}>
            <Radio.Group>
              <Radio value="accepted">Joyfully attending</Radio>
              <Radio value="declined">Unable to attend</Radio>
              <Radio value="maybe">Not sure yet</Radio>
            </Radio.Group>
          </Form.Item>
          {data.events.length > 0 && (
            <Form.Item name="eventIds" label="Events">
              <Checkbox.Group
                options={data.events.map((e) => ({ label: e.name, value: e.id }))}
              />
            </Form.Item>
          )}
          <Form.Item name="message" label="Message (optional)">
            <Input.TextArea rows={3} placeholder="Dietary needs, travel notes…" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block size="large" loading={submitting}>
            Submit RSVP
          </Button>
        </Form>
      </Card>
    </div>
  );
}
