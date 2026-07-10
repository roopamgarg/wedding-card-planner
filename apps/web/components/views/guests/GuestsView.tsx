"use client";

import { useState } from "react";
import { Button, Card, Input, Table, Tabs, Tag, Typography, message } from "antd";
import { pasteGuestsAction } from "@/lib/actions/guests";
import { PageContainer } from "@/components/app/PageContainer";

type GuestsViewProps = {
  weddingId: string;
  slug: string;
  data: {
    guests: {
      id: string;
      name: string;
      email: string | null;
      phone: string | null;
      circle: string | null;
      rsvpStatus: string;
    }[];
    circles: { id: string; name: string; count: number }[];
    accessMatrix: { guestId: string; guestName: string; events: Record<string, boolean> }[];
    events: { id: string; name: string }[];
  };
};

export function GuestsView({ weddingId, slug, data }: GuestsViewProps) {
  const [pasteText, setPasteText] = useState("");
  const [importing, setImporting] = useState(false);

  async function handleImport() {
    if (!pasteText.trim()) return;
    setImporting(true);
    try {
      const result = await pasteGuestsAction(weddingId, { text: pasteText });
      message.success(`Imported ${result.count} guests`);
      setPasteText("");
    } finally {
      setImporting(false);
    }
  }

  const listTab = (
    <Table
      rowKey="id"
      dataSource={data.guests}
      locale={{ emptyText: "No guests yet — paste a list or add manually." }}
      columns={[
        { title: "Name", dataIndex: "name" },
        { title: "Email", dataIndex: "email", render: (v) => v ?? "—" },
        { title: "Phone", dataIndex: "phone", render: (v) => v ?? "—" },
        { title: "Circle", dataIndex: "circle", render: (v) => (v ? <Tag>{v}</Tag> : "—") },
        { title: "RSVP", dataIndex: "rsvpStatus", render: (v) => <Tag>{v}</Tag> },
      ]}
    />
  );

  const circlesTab = (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      {data.circles.length === 0 ? (
        <Typography.Text type="secondary">Create circles to group family, friends, office…</Typography.Text>
      ) : (
        data.circles.map((c) => (
          <Card key={c.id} size="small" style={{ width: 200 }}>
            <Typography.Text strong>{c.name}</Typography.Text>
            <div>{c.count} guests</div>
          </Card>
        ))
      )}
    </div>
  );

  const importTab = (
    <Card>
      <Typography.Paragraph type="secondary">
        Paste names — one per line. Optional: email or phone after a comma.
      </Typography.Paragraph>
      <Input.TextArea
        rows={8}
        value={pasteText}
        onChange={(e) => setPasteText(e.target.value)}
        placeholder={"Sharma Family, sharma@email.com\nRahul Verma, +91 98765 43210"}
      />
      <Button type="primary" style={{ marginTop: 12 }} loading={importing} onClick={handleImport}>
        Import guests
      </Button>
    </Card>
  );

  const matrixColumns = [
    { title: "Guest", dataIndex: "guestName", fixed: "left" as const, width: 160 },
    ...data.events.map((ev) => ({
      title: ev.name,
      dataIndex: ["events", ev.id],
      render: (_: unknown, row: (typeof data.accessMatrix)[0]) => (
        <Tag color={row.events[ev.id] ? "green" : "default"}>{row.events[ev.id] ? "Yes" : "No"}</Tag>
      ),
    })),
  ];

  const matrixTab = (
    <Table
      rowKey="guestId"
      scroll={{ x: "max-content" }}
      dataSource={data.accessMatrix}
      locale={{ emptyText: "Add guests and events to manage who is invited where." }}
      columns={matrixColumns}
    />
  );

  return (
    <PageContainer title="Guests" subtitle="Organize circles, import your list, and control who is invited to what.">
      <Tabs
        items={[
          { key: "list", label: "Guest list", children: listTab },
          { key: "circles", label: "Circles", children: circlesTab },
          { key: "import", label: "Paste import", children: importTab },
          { key: "matrix", label: "Access matrix", children: matrixTab },
        ]}
      />
    </PageContainer>
  );
}
