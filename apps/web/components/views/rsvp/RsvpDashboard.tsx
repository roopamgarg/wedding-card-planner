"use client";

import { Card, Col, Row, Statistic, Table, Tag, Typography } from "antd";

type RsvpDashboardProps = {
  data: {
    summary: { pending: number; accepted: number; declined: number; maybe: number };
    responses: {
      id: string;
      guestName: string;
      status: string;
      eventName: string;
      respondedAt: string | null;
    }[];
  };
};

const statusColor: Record<string, string> = {
  accepted: "green",
  declined: "red",
  maybe: "gold",
  pending: "default",
};

export function RsvpDashboard({ data }: RsvpDashboardProps) {
  const { summary, responses } = data;

  return (
    <div>
      <Typography.Title level={3} style={{ fontFamily: '"Playfair Display", serif', marginBottom: 24 }}>
        RSVP responses
      </Typography.Title>
      <Row gutter={16} style={{ marginBottom: 24 }}>
        {(
          [
            ["Pending", summary.pending],
            ["Attending", summary.accepted],
            ["Declined", summary.declined],
            ["Maybe", summary.maybe],
          ] as const
        ).map(([label, value]) => (
          <Col xs={12} sm={6} key={label}>
            <Card>
              <Statistic title={label} value={value} />
            </Card>
          </Col>
        ))}
      </Row>
      <Card title="All responses">
        <Table
          rowKey="id"
          dataSource={responses}
          locale={{ emptyText: "Responses appear here as guests RSVP." }}
          columns={[
            { title: "Guest", dataIndex: "guestName" },
            { title: "Event", dataIndex: "eventName" },
            {
              title: "Status",
              dataIndex: "status",
              render: (s) => <Tag color={statusColor[s] ?? "default"}>{s}</Tag>,
            },
            { title: "Responded", dataIndex: "respondedAt", render: (v) => v ?? "—" },
          ]}
        />
      </Card>
    </div>
  );
}
