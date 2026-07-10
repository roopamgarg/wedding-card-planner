"use client";

import { Table, Tag } from "antd";

type DeliveryRow = {
  id: string;
  guestName: string;
  channel: string;
  status: string;
  updatedAt: string;
};

const STATUS_COLORS: Record<string, string> = {
  queued: "default",
  sent: "blue",
  delivered: "cyan",
  opened: "green",
  failed: "red",
  user_confirmed_sent: "purple",
};

export function DeliveryBoard({ deliveries }: { deliveries: DeliveryRow[] }) {
  return (
    <Table
      rowKey="id"
      dataSource={deliveries}
      locale={{ emptyText: "No deliveries yet — send your first invite to track status here." }}
      columns={[
        { title: "Guest", dataIndex: "guestName" },
        { title: "Channel", dataIndex: "channel", render: (c) => c.toUpperCase() },
        {
          title: "Status",
          dataIndex: "status",
          render: (s) => <Tag color={STATUS_COLORS[s] ?? "default"}>{s.replace(/_/g, " ")}</Tag>,
        },
        { title: "Updated", dataIndex: "updatedAt" },
      ]}
    />
  );
}
