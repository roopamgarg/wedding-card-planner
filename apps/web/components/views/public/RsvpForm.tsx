"use client";

import { useState } from "react";
import { Alert, Button, Input, InputNumber, Radio } from "antd";
import { Heart } from "lucide-react";
import type { PublicInviteContext } from "@/lib/controllers/public.controller";
import { submitRsvpAction } from "@/lib/actions/rsvp";

type Responses = Record<string, "ACCEPTED" | "DECLINED">;

export default function RsvpForm({
  token,
  context,
}: {
  token: string;
  context: PublicInviteContext;
}) {
  const existing = context.existing;
  const [responses, setResponses] = useState<Responses>(
    Object.fromEntries(
      (existing?.responses ?? []).map((r) => [r.eventId, r.status])
    )
  );
  const [headcount, setHeadcount] = useState<number>(existing?.headcount ?? 1);
  const [dietary, setDietary] = useState(existing?.dietary ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [editing, setEditing] = useState(!existing);

  const submit = async () => {
    setBusy(true);
    setError(null);
    const result = await submitRsvpAction(token, {
      responses: Object.entries(responses).map(([eventId, status]) => ({
        eventId,
        status,
      })),
      headcount,
      dietary: dietary || undefined,
    });
    setBusy(false);
    if (result.error) setError(result.error);
    else setDone(true);
  };

  if (done || (!editing && existing)) {
    return (
      <div className="text-center" aria-live="polite">
        <Heart className="mx-auto h-10 w-10 text-primary fill-primary" aria-hidden />
        <h1 className="font-serif text-3xl font-bold text-primary mt-4">Thank you!</h1>
        <p className="text-charcoal-muted mt-2">
          Your RSVP is in, {context.guestName}.
        </p>
        <Button
          className="!mt-6"
          onClick={() => {
            setDone(false);
            setEditing(true);
          }}
        >
          Change my response
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md">
      <h1 className="font-serif text-3xl font-bold text-primary text-center">
        {context.content.partner1} &amp; {context.content.partner2}
      </h1>
      <p className="text-center text-charcoal-muted mt-1 mb-8">
        Will you join us, {context.guestName}?
      </p>

      {error && <Alert type="error" message={error} showIcon className="!mb-4" />}

      <div className="flex flex-col gap-4">
        {context.events.map((event) => (
          <div
            key={event.id}
            className="rounded-2xl border border-border-warm bg-white p-4"
          >
            <p className="font-semibold mb-2">
              {event.name}
              {event.date && (
                <span className="text-charcoal-muted font-normal text-sm ml-2">
                  {new Date(event.date).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                  })}
                </span>
              )}
            </p>
            <Radio.Group
              aria-label={`RSVP for ${event.name}`}
              value={responses[event.id]}
              onChange={(e) =>
                setResponses((prev) => ({ ...prev, [event.id]: e.target.value }))
              }
              options={[
                { value: "ACCEPTED", label: "Joyfully accept" },
                { value: "DECLINED", label: "Regretfully decline" },
              ]}
            />
          </div>
        ))}

        <div className="rounded-2xl border border-border-warm bg-white p-4 flex flex-col gap-3">
          <label className="flex items-center justify-between">
            <span className="font-medium">Guests attending (including you)</span>
            <InputNumber
              min={1}
              max={20}
              value={headcount}
              aria-label="Guests attending"
              onChange={(v) => setHeadcount(v ?? 1)}
            />
          </label>
          <Input
            placeholder="Dietary needs (optional)"
            aria-label="Dietary needs"
            value={dietary}
            onChange={(e) => setDietary(e.target.value)}
          />
        </div>

        <Button
          type="primary"
          size="large"
          block
          loading={busy}
          disabled={Object.keys(responses).length === 0}
          onClick={submit}
        >
          Send RSVP
        </Button>
      </div>
    </div>
  );
}
