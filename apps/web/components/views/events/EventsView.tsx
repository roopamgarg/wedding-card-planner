"use client";

import { useState } from "react";
import { Button, Card, DatePicker, Empty, Form, Input, List, Modal, Space, Tag, Typography } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { createEventAction } from "@/lib/actions/events";

type EventRow = {
  id: string;
  name: string;
  date: string | null;
  venue: string | null;
  guestCount: number;
  isActive: boolean;
};

type EventsViewProps = {
  weddingId: string;
  slug: string;
  events: EventRow[];
};

export function EventsView({ weddingId, slug, events: initial }: EventsViewProps) {
  const [events, setEvents] = useState(initial);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const [saving, setSaving] = useState(false);

  async function handleCreate(values: { name: string; venue?: string; date?: unknown }) {
    setSaving(true);
    try {
      const result = await createEventAction(weddingId, {
        name: values.name,
        venue: values.venue,
        date: values.date ? new Date(String(values.date)) : undefined,
      });
      setEvents((prev) => [
        ...prev,
        {
          id: result.id,
          name: values.name,
          date: null,
          venue: values.venue ?? null,
          guestCount: 0,
          isActive: true,
        },
      ]);
      setOpen(false);
      form.resetFields();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <Typography.Title level={3} style={{ margin: 0, fontFamily: '"Playfair Display", serif' }}>
          Events
        </Typography.Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setOpen(true)}>
          Add event
        </Button>
      </div>

      {events.length === 0 ? (
        <Card>
          <Empty description="No events yet — add your wedding, sangeet, reception, and more.">
            <Button type="primary" onClick={() => setOpen(true)}>
              Add your first event
            </Button>
          </Empty>
        </Card>
      ) : (
        <List
          grid={{ gutter: 16, xs: 1, sm: 1, md: 2, lg: 2 }}
          dataSource={events}
          renderItem={(ev) => (
            <List.Item>
              <Card
                title={ev.name}
                extra={<Tag color={ev.isActive ? "green" : "default"}>{ev.isActive ? "Active" : "Hidden"}</Tag>}
              >
                {ev.date && <Typography.Text type="secondary">{ev.date}</Typography.Text>}
                {ev.venue && <div>{ev.venue}</div>}
                <Typography.Text>{ev.guestCount} guests invited</Typography.Text>
              </Card>
            </List.Item>
          )}
        />
      )}

      <Modal title="Add event" open={open} onCancel={() => setOpen(false)} footer={null} destroyOnClose>
        <Form form={form} layout="vertical" onFinish={handleCreate}>
          <Form.Item name="name" label="Event name" rules={[{ required: true }]}>
            <Input placeholder="Wedding ceremony" />
          </Form.Item>
          <Form.Item name="date" label="Date">
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>
          <Form.Item name="venue" label="Venue">
            <Input placeholder="Optional" />
          </Form.Item>
          <Space>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="primary" htmlType="submit" loading={saving}>
              Save
            </Button>
          </Space>
        </Form>
      </Modal>
    </div>
  );
}
