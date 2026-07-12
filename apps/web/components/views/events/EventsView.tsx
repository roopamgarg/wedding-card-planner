"use client";

import { useState } from "react";
import { App, Button, DatePicker, Input, Modal, Switch, TimePicker } from "antd";
import dayjs, { type Dayjs } from "dayjs";
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2 } from "lucide-react";
import type { EventDTO } from "@/lib/models/repositories/event.repository";
import {
  createEvent,
  deleteEvent,
  reorderEvents,
  toggleEventActive,
  updateEvent,
} from "@/lib/actions/events";
import AsyncBoundary from "@/components/views/shared/AsyncBoundary";

type Draft = {
  name: string;
  date: Dayjs | null;
  startTime: Dayjs | null;
  venue: string;
};

const emptyDraft: Draft = { name: "", date: null, startTime: null, venue: "" };

function toInput(draft: Draft) {
  return {
    name: draft.name,
    date: draft.date ? draft.date.toDate() : undefined,
    startTime: draft.startTime ? draft.startTime.format("HH:mm") : undefined,
    venue: draft.venue || undefined,
  };
}

export default function EventsView({
  slug,
  initialEvents,
}: {
  slug: string;
  initialEvents: EventDTO[];
}) {
  const { message } = App.useApp();
  const [events, setEvents] = useState(initialEvents);
  const [editing, setEditing] = useState<EventDTO | null>(null);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setEditing(null);
    setDraft(emptyDraft);
    setOpen(true);
  };

  const openEdit = (event: EventDTO) => {
    setEditing(event);
    setDraft({
      name: event.name,
      date: event.date ? dayjs(event.date) : null,
      startTime: event.startTime ? dayjs(event.startTime, "HH:mm") : null,
      venue: event.venue ?? "",
    });
    setOpen(true);
  };

  const save = async () => {
    setSaving(true);
    try {
      if (editing) {
        const updated = await updateEvent(slug, editing.id, toInput(draft));
        setEvents((prev) => prev.map((e) => (e.id === updated.id ? updated : e)));
      } else {
        const created = await createEvent(slug, toInput(draft));
        setEvents((prev) => [...prev, created]);
      }
      setOpen(false);
    } catch {
      message.error("Could not save the event — check the fields and try again.");
    } finally {
      setSaving(false);
    }
  };

  const toggle = async (event: EventDTO) => {
    const updated = await toggleEventActive(slug, event.id);
    setEvents((prev) => prev.map((e) => (e.id === updated.id ? updated : e)));
  };

  const remove = async (event: EventDTO) => {
    await deleteEvent(slug, event.id);
    setEvents((prev) => prev.filter((e) => e.id !== event.id));
  };

  const move = async (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= events.length) return;
    const next = [...events];
    [next[index], next[target]] = [next[target], next[index]];
    setEvents(next);
    await reorderEvents(slug, next.map((e) => e.id));
  };

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-3xl font-bold text-primary">Events</h1>
        <Button type="primary" icon={<Plus size={16} />} onClick={openCreate}>
          Add Event
        </Button>
      </div>

      <AsyncBoundary
        empty={events.length === 0}
        emptyText="Add your wedding celebrations"
        emptyAction={
          <Button type="primary" onClick={openCreate}>
            Add your first event
          </Button>
        }
      >
        <ul className="flex flex-col gap-3">
          {events.map((event, index) => (
            <li
              key={event.id}
              className="flex items-center gap-4 rounded-2xl border border-border-warm bg-white px-5 py-4"
            >
              <div className="flex flex-col gap-1">
                <Button
                  size="small"
                  type="text"
                  aria-label={`Move ${event.name} up`}
                  icon={<ArrowUp size={14} />}
                  disabled={index === 0}
                  onClick={() => move(index, -1)}
                />
                <Button
                  size="small"
                  type="text"
                  aria-label={`Move ${event.name} down`}
                  icon={<ArrowDown size={14} />}
                  disabled={index === events.length - 1}
                  onClick={() => move(index, 1)}
                />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-charcoal">{event.name}</p>
                <p className="text-sm text-charcoal-muted">
                  {[
                    event.date
                      ? new Date(event.date).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })
                      : null,
                    event.startTime,
                    event.venue,
                  ]
                    .filter(Boolean)
                    .join(" · ") || "Details to be decided"}
                </p>
              </div>
              <Switch
                checked={event.active}
                onChange={() => toggle(event)}
                aria-label={`${event.name} active`}
              />
              <Button
                type="text"
                aria-label={`Edit ${event.name}`}
                icon={<Pencil size={16} />}
                onClick={() => openEdit(event)}
              />
              <Button
                type="text"
                danger
                aria-label={`Delete ${event.name}`}
                icon={<Trash2 size={16} />}
                onClick={() => remove(event)}
              />
            </li>
          ))}
        </ul>
      </AsyncBoundary>

      <Modal
        title={editing ? "Edit Event" : "Add New Event"}
        open={open}
        onOk={save}
        okText={editing ? "Save" : "Add Event"}
        okButtonProps={{ disabled: draft.name.trim() === "", loading: saving }}
        onCancel={() => setOpen(false)}
        destroyOnHidden
      >
        <div className="flex flex-col gap-3 py-2">
          <Input
            placeholder="Event name — e.g., Sangeet Ceremony"
            aria-label="Event name"
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
          />
          <DatePicker
            placeholder="Date"
            aria-label="Event date"
            value={draft.date}
            onChange={(date) => setDraft({ ...draft, date })}
            style={{ width: "100%" }}
          />
          <TimePicker
            placeholder="Start time"
            aria-label="Start time"
            format="HH:mm"
            value={draft.startTime}
            onChange={(startTime) => setDraft({ ...draft, startTime })}
            style={{ width: "100%" }}
          />
          <Input
            placeholder="Venue — e.g., The Grand Heritage Palace"
            aria-label="Venue"
            value={draft.venue}
            onChange={(e) => setDraft({ ...draft, venue: e.target.value })}
          />
        </div>
      </Modal>
    </div>
  );
}
