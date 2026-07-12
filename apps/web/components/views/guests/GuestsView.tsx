"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input, Modal, Select, Table } from "antd";
import { ClipboardPaste, Grid3x3, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import type { GuestDTO } from "@/lib/models/repositories/guest.repository";
import type { CircleDTO } from "@/lib/models/repositories/guest-circle.repository";
import { createGuest, deleteGuest, updateGuest } from "@/lib/actions/guests";
import AsyncBoundary from "@/components/views/shared/AsyncBoundary";
import CirclesPanel from "./CirclesPanel";
import PasteImportModal from "./PasteImportModal";

const UNASSIGNED = "__unassigned__";

export default function GuestsView({
  slug,
  initialGuests,
  circles,
}: {
  slug: string;
  initialGuests: GuestDTO[];
  circles: CircleDTO[];
}) {
  const router = useRouter();
  const [guests, setGuests] = useState(initialGuests);
  const [search, setSearch] = useState("");
  const [circleFilter, setCircleFilter] = useState<string | undefined>();
  const [addOpen, setAddOpen] = useState(false);
  const [pasteOpen, setPasteOpen] = useState(false);
  const [draft, setDraft] = useState({ name: "", phone: "", email: "", circleId: undefined as string | undefined });
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(
    () =>
      guests.filter((g) => {
        if (search && !g.name.toLowerCase().includes(search.toLowerCase())) return false;
        if (circleFilter === UNASSIGNED) return g.circleId === null;
        if (circleFilter) return g.circleId === circleFilter;
        return true;
      }),
    [guests, search, circleFilter]
  );

  const add = async () => {
    setSaving(true);
    try {
      const guest = await createGuest(slug, {
        name: draft.name,
        phone: draft.phone,
        email: draft.email,
        circleId: draft.circleId,
      });
      setGuests((prev) => [...prev, guest]);
      setDraft({ name: "", phone: "", email: "", circleId: undefined });
      setAddOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const reassign = async (guest: GuestDTO, circleId: string | null) => {
    const updated = await updateGuest(slug, guest.id, { circleId: circleId ?? undefined });
    setGuests((prev) => prev.map((g) => (g.id === guest.id ? { ...updated, circleId } : g)));
    router.refresh();
  };

  const remove = async (guest: GuestDTO) => {
    await deleteGuest(slug, guest.id);
    setGuests((prev) => prev.filter((g) => g.id !== guest.id));
    router.refresh();
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="font-serif text-3xl font-bold text-primary">Organize Guests</h1>
          <p className="text-charcoal-muted">
            Assign your guests to circles to streamline invitations.
          </p>
        </div>
        <div className="flex gap-2">
          <Link href={`/w/${slug}/guests/matrix`}>
            <Button icon={<Grid3x3 size={15} />}>Who&apos;s invited to what?</Button>
          </Link>
          <Button icon={<ClipboardPaste size={15} />} onClick={() => setPasteOpen(true)}>
            Paste import
          </Button>
          <Button type="primary" icon={<Plus size={15} />} onClick={() => setAddOpen(true)}>
            New Guest
          </Button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 rounded-2xl border border-border-warm bg-white p-5">
          <div className="flex gap-3 mb-4">
            <Input.Search
              placeholder="Search guests..."
              aria-label="Search guests"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ maxWidth: 280 }}
            />
            <Select
              allowClear
              placeholder="Filter by circle"
              aria-label="Filter by circle"
              style={{ width: 200 }}
              value={circleFilter}
              onChange={setCircleFilter}
              options={[
                { value: UNASSIGNED, label: "Unassigned" },
                ...circles.map((c) => ({ value: c.id, label: c.name })),
              ]}
            />
          </div>

          <AsyncBoundary
            empty={guests.length === 0}
            emptyText="Your guest list is empty — add your first guest"
            emptyAction={
              <Button type="primary" onClick={() => setAddOpen(true)}>
                New Guest
              </Button>
            }
          >
            <Table
              rowKey="id"
              dataSource={filtered}
              pagination={filtered.length > 25 ? { pageSize: 25 } : false}
              columns={[
                {
                  title: "Guest Name",
                  key: "name",
                  render: (_, g: GuestDTO) => (
                    <div>
                      <p className="font-medium">{g.name}</p>
                      <p className="text-xs text-charcoal-muted">
                        {g.phone ?? g.email ?? "No contact"}
                      </p>
                    </div>
                  ),
                },
                {
                  title: "Circle",
                  key: "circle",
                  render: (_, g: GuestDTO) => (
                    <Select
                      size="small"
                      style={{ width: 150 }}
                      placeholder="Unassigned"
                      aria-label={`Circle for ${g.name}`}
                      value={g.circleId ?? undefined}
                      onChange={(value) => reassign(g, value ?? null)}
                      allowClear
                      options={circles.map((c) => ({ value: c.id, label: c.name }))}
                    />
                  ),
                },
                {
                  title: "",
                  key: "actions",
                  width: 50,
                  render: (_, g: GuestDTO) => (
                    <Button
                      type="text"
                      danger
                      aria-label={`Delete ${g.name}`}
                      icon={<Trash2 size={15} />}
                      onClick={() => remove(g)}
                    />
                  ),
                },
              ]}
            />
          </AsyncBoundary>
        </div>

        <CirclesPanel slug={slug} circles={circles} onChanged={() => router.refresh()} />
      </div>

      <Modal
        title="New Guest"
        open={addOpen}
        onOk={add}
        okText="Add Guest"
        okButtonProps={{ disabled: draft.name.trim() === "", loading: saving }}
        onCancel={() => setAddOpen(false)}
        destroyOnHidden
      >
        <div className="flex flex-col gap-3 py-2">
          <Input
            placeholder="Guest name"
            aria-label="Guest name"
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
          />
          <Input
            placeholder="Phone (for WhatsApp/SMS invites)"
            aria-label="Guest phone"
            value={draft.phone}
            onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
          />
          <Input
            placeholder="Email"
            aria-label="Guest email"
            value={draft.email}
            onChange={(e) => setDraft({ ...draft, email: e.target.value })}
          />
          <Select
            placeholder="Circle (optional)"
            aria-label="Guest circle"
            allowClear
            value={draft.circleId}
            onChange={(circleId) => setDraft({ ...draft, circleId })}
            options={circles.map((c) => ({ value: c.id, label: c.name }))}
          />
        </div>
      </Modal>

      <PasteImportModal
        slug={slug}
        open={pasteOpen}
        onClose={() => setPasteOpen(false)}
        onImported={() => router.refresh()}
      />
    </div>
  );
}
