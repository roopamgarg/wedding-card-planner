"use client";

import Link from "next/link";
import { Card, Col, List, Progress, Row, Statistic, Tag, Typography } from "antd";
import { SetupProgress } from "@/components/app/SetupProgress";
import { PageContainer } from "@/components/app/PageContainer";

type DashboardViewProps = {
  slug: string;
  data: {
    stats: { totalGuests: number; invited: number; confirmed: number; awaiting: number };
    eventsSummary: { name: string; count: number }[];
    recentRsvps: { guestName: string; status: string; time: string }[];
    todos: { id: string; title: string; done: boolean }[];
    wedding: { setupSteps: Parameters<typeof SetupProgress>[0]["steps"] };
  };
};

export function DashboardView({ slug, data }: DashboardViewProps) {
  const { stats, eventsSummary, recentRsvps, todos, wedding } = data;
  const invitePct = stats.totalGuests ? Math.round((stats.invited / stats.totalGuests) * 100) : 0;

  return (
    <PageContainer>
      <SetupProgress slug={slug} steps={wedding.setupSteps} />

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {[
          { title: "Total guests", value: stats.totalGuests, href: `/w/${slug}/guests` },
          { title: "Invited", value: stats.invited, extra: `${invitePct}% sent` },
          { title: "Confirmed", value: stats.confirmed, extra: "Attending" },
          { title: "Awaiting", value: stats.awaiting, extra: "Pending RSVP" },
        ].map((s) => (
          <Col xs={12} lg={6} key={s.title}>
            <Card>
              <Statistic title={s.title} value={s.value} />
              {s.extra && (
                <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                  {s.extra}
                </Typography.Text>
              )}
              {s.href && (
                <div style={{ marginTop: 8 }}>
                  <Link href={s.href}>View all →</Link>
                </div>
              )}
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={14}>
          <Card title="Guests by event">
            {eventsSummary.length === 0 ? (
              <Typography.Text type="secondary">
                Add events and guests to see breakdown.{" "}
                <Link href={`/w/${slug}/events`}>Add events</Link>
              </Typography.Text>
            ) : (
              eventsSummary.map((ev) => (
                <div key={ev.name} style={{ marginBottom: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span>{ev.name}</span>
                    <span>{ev.count} guests</span>
                  </div>
                  <Progress percent={stats.totalGuests ? (ev.count / stats.totalGuests) * 100 : 0} showInfo={false} />
                </div>
              ))
            )}
          </Card>
        </Col>
        <Col xs={24} lg={10}>
          <Card title="Recent RSVP activity" extra={<Link href={`/w/${slug}/rsvp`}>View all</Link>}>
            <List
              dataSource={recentRsvps}
              locale={{ emptyText: "No responses yet" }}
              renderItem={(item) => (
                <List.Item>
                  <List.Item.Meta title={item.guestName} description={item.time} />
                  <Tag color={item.status === "accepted" ? "green" : "default"}>{item.status}</Tag>
                </List.Item>
              )}
            />
          </Card>
          {todos.length > 0 && (
            <Card title="To do" style={{ marginTop: 16 }}>
              <List
                dataSource={todos}
                renderItem={(t) => (
                  <List.Item>
                    <Typography.Text delete={t.done}>{t.title}</Typography.Text>
                  </List.Item>
                )}
              />
            </Card>
          )}
        </Col>
      </Row>
    </PageContainer>
  );
}
