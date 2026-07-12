"use client";

import { useEffect, useRef, useState } from "react";
import { App, Input } from "antd";
import type { InvitationDTO } from "@/lib/models/repositories/invitation.repository";
import type { TemplateDTO } from "@/lib/models/repositories/invitation-template.repository";
import type { InvitationContent } from "@/lib/validators/invitation.schema";
import { saveInvitationContent } from "@/lib/actions/invitations";
import InviteCard from "./InviteCard";

const AUTOSAVE_MS = 800;

export default function Editor({
  slug,
  invitation,
  template,
}: {
  slug: string;
  invitation: InvitationDTO;
  template: TemplateDTO;
}) {
  const { message } = App.useApp();
  const [content, setContent] = useState<InvitationContent>(invitation.content);
  const [saveState, setSaveState] = useState<"saved" | "saving" | "dirty">("saved");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const edit = (patch: Partial<InvitationContent>) => {
    setContent((prev) => ({ ...prev, ...patch }));
    setSaveState("dirty");
  };

  useEffect(() => {
    if (saveState !== "dirty") return;
    timer.current = setTimeout(async () => {
      setSaveState("saving");
      try {
        await saveInvitationContent(slug, invitation.id, content);
        setSaveState("saved");
      } catch {
        setSaveState("dirty");
        message.error("Could not save your changes.");
      }
    }, AUTOSAVE_MS);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [content, saveState]);

  return (
    <div className="grid lg:grid-cols-2 gap-10 items-start">
      <div className="order-2 lg:order-1">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-serif text-3xl font-bold text-primary">
              Customize Invitation
            </h1>
            <p className="text-charcoal-muted">{template.name}</p>
          </div>
          <span
            className="text-sm text-charcoal-muted"
            data-testid="save-indicator"
            aria-live="polite"
          >
            {saveState === "saved" && "Saved"}
            {saveState === "saving" && "Saving…"}
            {saveState === "dirty" && "Unsaved changes"}
          </span>
        </div>

        <div className="flex flex-col gap-4">
          <Input
            size="large"
            aria-label="Partner 1 name"
            placeholder="Partner 1 name"
            value={content.partner1}
            onChange={(e) => edit({ partner1: e.target.value })}
          />
          <Input
            size="large"
            aria-label="Partner 2 name"
            placeholder="Partner 2 name"
            value={content.partner2}
            onChange={(e) => edit({ partner2: e.target.value })}
          />
          <Input
            size="large"
            aria-label="Date text"
            placeholder="Date — e.g. 12 December 2026"
            value={content.date ?? ""}
            onChange={(e) => edit({ date: e.target.value || undefined })}
          />
          <Input
            size="large"
            aria-label="Venue"
            placeholder="Venue"
            value={content.venue ?? ""}
            onChange={(e) => edit({ venue: e.target.value || undefined })}
          />
          <Input.TextArea
            rows={3}
            aria-label="Personal message"
            placeholder="A personal message for your guests (optional)"
            value={content.message ?? ""}
            onChange={(e) => edit({ message: e.target.value || undefined })}
          />

          <div>
            <p className="text-sm font-medium text-charcoal mb-2">Palette</p>
            <div className="flex gap-2" role="radiogroup" aria-label="Primary color">
              {template.config.allowedColors.map((color) => {
                const selected = (content.primaryColor ?? template.config.colors.primary) === color;
                return (
                  <button
                    key={color}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    aria-label={`Primary color ${color}`}
                    onClick={() => edit({ primaryColor: color })}
                    className={`h-9 w-9 rounded-full border-2 transition-transform ${
                      selected ? "border-charcoal scale-110" : "border-border-warm"
                    }`}
                    style={{ background: color }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="order-1 lg:order-2 lg:sticky lg:top-6">
        <InviteCard content={content} config={template.config} />
      </div>
    </div>
  );
}
