"use client";

import { useActionState, useState } from "react";
import { Alert, Button, DatePicker, Input, Steps, Switch } from "antd";
import type { Dayjs } from "dayjs";
import {
  createWeddingAction,
  type CreateWeddingFormState,
} from "@/lib/actions/wedding";
import { DEFAULT_EVENTS } from "@/lib/validators/wedding.schema";
import InvitePreviewCard from "./InvitePreviewCard";

const THEMES = [
  { id: "royal-heritage", name: "Royal Heritage", swatch: "#800020" },
  { id: "pastel-rose", name: "Pastel Rose", swatch: "#F7EBE8" },
  { id: "emerald-royale", name: "Emerald Royale", swatch: "#0f5132" },
] as const;

export default function OnboardingWizard() {
  const [step, setStep] = useState(0);
  const [partner1, setPartner1] = useState("");
  const [partner2, setPartner2] = useState("");
  const [date, setDate] = useState<Dayjs | null>(null);
  const [events, setEvents] = useState<string[]>([...DEFAULT_EVENTS]);
  const [themeId, setThemeId] = useState<string>(THEMES[0].id);

  const [state, formAction, pending] = useActionState<
    CreateWeddingFormState,
    FormData
  >(createWeddingAction, { error: null });

  const coupleComplete = partner1.trim() !== "" && partner2.trim() !== "";
  const isoDate = date ? date.toDate().toISOString() : "";

  const toggleEvent = (name: string, on: boolean) =>
    setEvents((prev) => (on ? [...prev, name] : prev.filter((e) => e !== name)));

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 grid lg:grid-cols-2 gap-12 items-start">
      <div>
        <h1 className="font-serif text-4xl font-bold text-primary mb-2">
          Create Your Wedding
        </h1>
        <p className="text-charcoal-muted mb-8">
          Let&apos;s set the foundation for your celebration.
        </p>

        <Steps
          size="small"
          current={step}
          items={[{ title: "Couple" }, { title: "Events" }, { title: "Theme" }]}
          className="!mb-8"
        />

        {state.error && (
          <Alert type="error" message={state.error} showIcon className="!mb-4" />
        )}

        {step === 0 && (
          <div className="flex flex-col gap-4">
            <Input
              size="large"
              placeholder="Partner 1 name — e.g. Aarav"
              aria-label="Partner 1 name"
              value={partner1}
              onChange={(e) => setPartner1(e.target.value)}
            />
            <Input
              size="large"
              placeholder="Partner 2 name — e.g. Aditi"
              aria-label="Partner 2 name"
              value={partner2}
              onChange={(e) => setPartner2(e.target.value)}
            />
            <DatePicker
              size="large"
              placeholder="Wedding date (optional)"
              aria-label="Wedding date"
              value={date}
              onChange={setDate}
            />
          </div>
        )}

        {step === 1 && (
          <div className="flex flex-col gap-3">
            {DEFAULT_EVENTS.map((name) => (
              <label
                key={name}
                className="flex items-center justify-between rounded-xl border border-border-warm bg-white px-4 py-3"
              >
                <span className="font-medium">{name}</span>
                <Switch
                  checked={events.includes(name)}
                  onChange={(on) => toggleEvent(name, on)}
                  aria-label={`Include ${name}`}
                />
              </label>
            ))}
            <p className="text-sm text-charcoal-muted">
              Not sure yet?{" "}
              <button
                type="button"
                className="text-primary underline-offset-2 hover:underline"
                onClick={() => {
                  setEvents([]);
                  setStep(2);
                }}
              >
                Skip for now
              </button>{" "}
              — you can add celebrations any time.
            </p>
          </div>
        )}

        {step === 2 && (
          <div>
          <div className="flex flex-col gap-3" role="radiogroup" aria-label="Theme">
            {THEMES.map((theme) => (
              <button
                key={theme.id}
                type="button"
                role="radio"
                aria-checked={themeId === theme.id}
                onClick={() => setThemeId(theme.id)}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                  themeId === theme.id
                    ? "border-primary bg-blush-light"
                    : "border-border-warm bg-white hover:border-border-active"
                }`}
              >
                <span
                  className="h-6 w-6 rounded-full border border-border-warm"
                  style={{ background: theme.swatch }}
                  aria-hidden
                />
                <span className="font-medium">{theme.name}</span>
              </button>
            ))}
          </div>
          {/* INV-063: schema-ready stub — WeddingMember supports co-planners. */}
          <p className="text-sm text-charcoal-muted mt-4">
            Planning together?{" "}
            <span className="text-charcoal/50" title="Coming soon">
              Invite a co-planner (coming soon)
            </span>
          </p>
          </div>
        )}

        <div className="flex items-center gap-3 mt-8">
          {step > 0 && (
            <Button size="large" onClick={() => setStep(step - 1)}>
              Back
            </Button>
          )}
          {step < 2 && (
            <Button
              type="primary"
              size="large"
              disabled={step === 0 && !coupleComplete}
              onClick={() => setStep(step + 1)}
            >
              Next
            </Button>
          )}
          {step === 2 && (
            <form action={formAction}>
              <input type="hidden" name="partner1" value={partner1} />
              <input type="hidden" name="partner2" value={partner2} />
              <input type="hidden" name="date" value={isoDate} />
              <input type="hidden" name="events" value={JSON.stringify(events)} />
              <input type="hidden" name="themeId" value={themeId} />
              <Button type="primary" size="large" htmlType="submit" loading={pending}>
                Create Wedding
              </Button>
            </form>
          )}
        </div>
      </div>

      <InvitePreviewCard
        partner1={partner1}
        partner2={partner2}
        date={isoDate || undefined}
      />
    </div>
  );
}
