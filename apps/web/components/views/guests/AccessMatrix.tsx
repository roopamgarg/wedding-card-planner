"use client";

import { useState } from "react";
import { App, Button, Checkbox } from "antd";
import { Undo2 } from "lucide-react";
import type { GuestDTO } from "@/lib/models/repositories/guest.repository";
import type { EventDTO } from "@/lib/models/repositories/event.repository";
import { toggleGuestEventAccess } from "@/lib/actions/guests";
import AsyncBoundary from "@/components/views/shared/AsyncBoundary";

type Cell = { guestId: string; eventId: string; invited: boolean };

export default function AccessMatrix({
  slug,
  initialGuests,
  events,
}: {
  slug: string;
  initialGuests: GuestDTO[];
  events: EventDTO[];
}) {
  const { message } = App.useApp();
  const [guests, setGuests] = useState(initialGuests);
  const [lastChange, setLastChange] = useState<Cell[] | null>(null);

  const isInvited = (guest: GuestDTO, eventId: string) =>
    guest.eventIds.includes(eventId);

  const applyLocal = (cells: Cell[]) =>
    setGuests((prev) =>
      prev.map((guest) => {
        const changes = cells.filter((c) => c.guestId === guest.id);
        if (changes.length === 0) return guest;
        let eventIds = [...guest.eventIds];
        for (const { eventId, invited } of changes) {
          eventIds = invited
            ? [...new Set([...eventIds, eventId])]
            : eventIds.filter((id) => id !== eventId);
        }
        return { ...guest, eventIds };
      })
    );

  /** Optimistic apply with rollback; records the inverse for undo. */
  const commit = async (cells: Cell[], recordUndo = true) => {
    const inverse = cells.map((c) => ({ ...c, invited: !c.invited }));
    applyLocal(cells);
    try {
      await Promise.all(
        cells.map((c) => toggleGuestEventAccess(slug, c.guestId, c.eventId, c.invited))
      );
      if (recordUndo) setLastChange(inverse);
    } catch {
      applyLocal(inverse);
      message.error("Could not save — your change was rolled back.");
    }
  };

  const toggle = (guest: GuestDTO, eventId: string) =>
    commit([{ guestId: guest.id, eventId, invited: !isInvited(guest, eventId) }]);

  const bulkSet = (eventId: string, invited: boolean) => {
    const cells = guests
      .filter((g) => isInvited(g, eventId) !== invited)
      .map((g) => ({ guestId: g.id, eventId, invited }));
    if (cells.length > 0) commit(cells);
  };

  const undo = () => {
    if (!lastChange) return;
    commit(lastChange, false);
    setLastChange(null);
  };

  const allInvited = (eventId: string) =>
    guests.length > 0 && guests.every((g) => isInvited(g, eventId));

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="font-serif text-3xl font-bold text-primary">
            Who is invited to what?
          </h1>
          <p className="text-charcoal-muted">Manage event access for each guest.</p>
        </div>
        <Button icon={<Undo2 size={15} />} disabled={!lastChange} onClick={undo}>
          Undo last change
        </Button>
      </div>

      <AsyncBoundary
        empty={guests.length === 0 || events.length === 0}
        emptyText={
          guests.length === 0
            ? "Add guests first, then choose who attends what"
            : "Add events first, then choose who attends what"
        }
      >
        {/* Desktop grid */}
        <div className="hidden md:block overflow-x-auto rounded-2xl border border-border-warm bg-white">
          <table className="w-full text-sm" data-testid="access-matrix">
            <thead>
              <tr className="border-b border-border-warm">
                <th className="text-left font-serif text-lg text-primary px-5 py-4">
                  Guests
                </th>
                {events.map((event) => (
                  <th key={event.id} className="px-4 py-4 text-center font-medium">
                    <div>{event.name}</div>
                    <Checkbox
                      className="!mt-1"
                      aria-label={`Select all for ${event.name}`}
                      checked={allInvited(event.id)}
                      onChange={(e) => bulkSet(event.id, e.target.checked)}
                    />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {guests.map((guest) => (
                <tr key={guest.id} className="border-b border-border-warm/60 last:border-0">
                  <td className="px-5 py-3 font-medium">{guest.name}</td>
                  {events.map((event) => (
                    <td key={event.id} className="px-4 py-3 text-center">
                      <Checkbox
                        aria-label={`${guest.name} invited to ${event.name}`}
                        checked={isInvited(guest, event.id)}
                        onChange={() => toggle(guest, event.id)}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile card stack (INV-057) */}
        <ul className="md:hidden flex flex-col gap-3" data-testid="access-matrix-mobile">
          {guests.map((guest) => (
            <li
              key={guest.id}
              className="rounded-2xl border border-border-warm bg-white p-4"
            >
              <p className="font-semibold mb-2">{guest.name}</p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {events.map((event) => (
                  <Checkbox
                    key={event.id}
                    aria-label={`${guest.name} invited to ${event.name}`}
                    checked={isInvited(guest, event.id)}
                    onChange={() => toggle(guest, event.id)}
                  >
                    {event.name}
                  </Checkbox>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </AsyncBoundary>
    </div>
  );
}
