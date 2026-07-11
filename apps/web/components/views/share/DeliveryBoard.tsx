"use client";

import { useMemo, useState } from "react";
import { Select, Table, Tag } from "antd";
import type { DeliveryDTO } from "@/lib/models/repositories/delivery.repository";
import AsyncBoundary from "@/components/views/shared/AsyncBoundary";
import RecoveryActions from "./RecoveryActions";

const STATUS_COLOR: Record<string, string> = {
  queued: "default",
  sent: "blue",
  delivered: "geekblue",
  opened: "green",
  link_ready: "gold",
  user_confirmed_sent: "blue",
  failed: "red",
};

const STATUS_LABEL: Record<string, string> = {
  queued: "Queued",
  sent: "Sent",
  delivered: "Delivered",
  opened: "Opened",
  link_ready: "Link ready",
  user_confirmed_sent: "Sent (confirmed)",
  failed: "Failed",
};

export default function DeliveryBoard({
  slug,
  deliveries,
}: {
  slug: string;
  deliveries: DeliveryDTO[];
}) {
  const [channelFilter, setChannelFilter] = useState<string | undefined>();
  const [statusFilter, setStatusFilter] = useState<string | undefined>();

  const filtered = useMemo(
    () =>
      deliveries.filter(
        (d) =>
          (!channelFilter || d.channel === channelFilter) &&
          (!statusFilter || d.status === statusFilter)
      ),
    [deliveries, channelFilter, statusFilter]
  );

  return (
    <section className="mt-10" data-testid="delivery-board">
      <div className="flex items-center gap-3 mb-4">
        <h2 className="font-serif text-2xl font-bold text-primary flex-1">
          Delivery status
        </h2>
        <Select
          allowClear
          placeholder="Channel"
          aria-label="Filter by channel"
          style={{ width: 140 }}
          value={channelFilter}
          onChange={setChannelFilter}
          options={[
            { value: "WHATSAPP", label: "WhatsApp" },
            { value: "SMS", label: "SMS" },
            { value: "EMAIL", label: "Email" },
          ]}
        />
        <Select
          allowClear
          placeholder="Status"
          aria-label="Filter by status"
          style={{ width: 170 }}
          value={statusFilter}
          onChange={setStatusFilter}
          options={Object.entries(STATUS_LABEL).map(([value, label]) => ({
            value,
            label,
          }))}
        />
      </div>

      <AsyncBoundary empty={deliveries.length === 0} emptyText="No invites sent yet">
        <Table
          rowKey="id"
          dataSource={filtered}
          pagination={filtered.length > 25 ? { pageSize: 25 } : false}
          columns={[
            { title: "Guest", dataIndex: "guestName", key: "guest" },
            {
              title: "Channel",
              dataIndex: "channel",
              key: "channel",
              render: (c: string) => c.charAt(0) + c.slice(1).toLowerCase(),
            },
            {
              title: "Status",
              dataIndex: "status",
              key: "status",
              render: (s: string) => (
                <Tag color={STATUS_COLOR[s]}>{STATUS_LABEL[s]}</Tag>
              ),
            },
            {
              title: "Last update",
              key: "when",
              render: (_, d: DeliveryDTO) => {
                const when = d.openedAt ?? d.deliveredAt ?? d.sentAt;
                return when ? new Date(when).toLocaleString() : "—";
              },
            },
            {
              title: "",
              key: "recovery",
              render: (_, d: DeliveryDTO) => (
                <RecoveryActions slug={slug} delivery={d} />
              ),
            },
          ]}
        />
      </AsyncBoundary>
    </section>
  );
}
