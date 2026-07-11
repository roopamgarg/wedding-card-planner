"use client";

import { useMemo, useState } from "react";
import { Card, Select, Statistic, Table, Tag } from "antd";
import type { RsvpDashboard } from "@/lib/controllers/rsvp.controller";
import type { RsvpRowDTO } from "@/lib/models/repositories/rsvp.repository";
import AsyncBoundary from "@/components/views/shared/AsyncBoundary";

export default function RsvpDashboardView({ dashboard }: { dashboard: RsvpDashboard }) {
  const [eventFilter, setEventFilter] = useState<string | undefined>();
  const [statusFilter, setStatusFilter] = useState<string | undefined>();

  const filtered = useMemo(
    () =>
      dashboard.rows.filter(
        (r) =>
          (!eventFilter || r.eventId === eventFilter) &&
          (!statusFilter || r.status === statusFilter)
      ),
    [dashboard.rows, eventFilter, statusFilter]
  );

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-primary mb-6">Responses</h1>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {dashboard.events.map((event) => (
          <Card key={event.eventId} size="small">
            <p className="font-serif font-bold text-charcoal mb-2">{event.eventName}</p>
            <div className="flex gap-6">
              <Statistic title="Confirmed" value={event.headcount} />
              <Statistic title="Accepted" value={event.accepted} />
              <Statistic title="Declined" value={event.declined} />
            </div>
          </Card>
        ))}
      </div>

      {dashboard.dietary.length > 0 && (
        <p className="mb-6 text-sm text-charcoal-muted">
          <strong>Dietary notes:</strong> {dashboard.dietary.join(" · ")}
        </p>
      )}

      <div className="flex gap-3 mb-4">
        <Select
          allowClear
          placeholder="Event"
          aria-label="Filter by event"
          style={{ width: 180 }}
          value={eventFilter}
          onChange={setEventFilter}
          options={dashboard.events.map((e) => ({
            value: e.eventId,
            label: e.eventName,
          }))}
        />
        <Select
          allowClear
          placeholder="Status"
          aria-label="Filter by RSVP status"
          style={{ width: 150 }}
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            { value: "ACCEPTED", label: "Accepted" },
            { value: "DECLINED", label: "Declined" },
          ]}
        />
      </div>

      <AsyncBoundary
        empty={dashboard.rows.length === 0}
        emptyText="No responses yet — they'll appear the moment guests RSVP"
      >
        <Table
          rowKey={(r: RsvpRowDTO) => `${r.guestId}-${r.eventId}`}
          dataSource={filtered}
          pagination={filtered.length > 25 ? { pageSize: 25 } : false}
          columns={[
            { title: "Guest", dataIndex: "guestName", key: "guest" },
            { title: "Event", dataIndex: "eventName", key: "event" },
            {
              title: "Response",
              dataIndex: "status",
              key: "status",
              render: (s: string) =>
                s === "ACCEPTED" ? (
                  <Tag color="green">Accepted</Tag>
                ) : (
                  <Tag color="red">Declined</Tag>
                ),
            },
            { title: "Party size", dataIndex: "headcount", key: "headcount" },
            {
              title: "Dietary",
              dataIndex: "dietary",
              key: "dietary",
              render: (d: string | null) => d ?? "—",
            },
          ]}
        />
      </AsyncBoundary>
    </div>
  );
}
