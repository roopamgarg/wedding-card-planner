"use client";

import { useState } from "react";
import { App, Alert, Badge, Button, Input, Popconfirm } from "antd";
import type { ChannelType } from "@wedding-card-planner/db";
import type { ChannelDTO } from "@/lib/models/repositories/channel.repository";
import {
  connectWhatsAppBusiness,
  linkChannel,
  resendChannelCode,
  unlinkChannel,
  verifyChannel,
} from "@/lib/actions/channels";

const META: Record<ChannelType, { title: string; placeholder: string; hint: string }> = {
  WHATSAPP: {
    title: "WhatsApp",
    placeholder: "+91 98765 43210",
    hint: "Invites open in your WhatsApp, sent from this number.",
  },
  SMS: {
    title: "Direct message (SMS)",
    placeholder: "+91 98765 43210",
    hint: "Invites open in your messages app.",
  },
  EMAIL: {
    title: "Email",
    placeholder: "you@example.com",
    hint: "Invites are emailed with replies coming to you.",
  },
};

export default function ChannelCard({
  slug,
  type,
  channel,
}: {
  slug: string;
  type: ChannelType;
  channel: ChannelDTO | null;
}) {
  const { message } = App.useApp();
  const meta = META[type];
  const [value, setValue] = useState("");
  const [code, setCode] = useState("");
  const [pendingId, setPendingId] = useState<string | null>(
    channel && !channel.verified ? channel.id : null
  );
  const [devCode, setDevCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await fn();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  };

  const link = () =>
    run(async () => {
      const result = await linkChannel(slug, type, value);
      setPendingId(result.channel.id);
      setDevCode(result.devCode ?? null);
    });

  const verify = () =>
    run(async () => {
      if (!pendingId) return;
      await verifyChannel(slug, pendingId, code);
      message.success(`${meta.title} verified`);
      setPendingId(null);
      setDevCode(null);
    });

  const resend = () =>
    run(async () => {
      if (!pendingId) return;
      const result = await resendChannelCode(slug, pendingId);
      setDevCode(result.devCode ?? null);
      setCode("");
      message.info("New code sent");
    });

  const disconnect = () =>
    run(async () => {
      if (!channel) return;
      await unlinkChannel(slug, channel.id);
    });

  const verified = channel?.verified ?? false;
  const businessConnected = channel?.businessConnected ?? false;

  const connectBusiness = () =>
    run(async () => {
      // Real flow: Meta Embedded Signup popup returns a code (see
      // docs/whatsapp-setup.md). Dev/fake mode exchanges a stub code.
      await connectWhatsAppBusiness(slug, `dev-${Date.now()}`);
      message.success("WhatsApp Business connected — sends are now automated");
    });

  return (
    <div
      className="rounded-2xl border border-border-warm bg-white p-5 flex flex-col gap-3"
      data-testid={`channel-card-${type.toLowerCase()}`}
    >
      <div className="flex items-center justify-between">
        <p className="font-serif text-lg font-bold text-charcoal">{meta.title}</p>
        <Badge
          status={verified ? "success" : pendingId ? "warning" : "default"}
          text={verified ? "Verified" : pendingId ? "Pending" : "Not linked"}
        />
      </div>
      <p className="text-sm text-charcoal-muted">{meta.hint}</p>

      {error && <Alert type="error" message={error} showIcon />}

      {verified && channel ? (
        <>
          <p className="font-medium">
            {channel.value}
            {businessConnected && (
              <span className="ml-2 text-xs text-primary font-semibold">
                Business · automated
              </span>
            )}
          </p>
          <Popconfirm title={`Disconnect ${meta.title}?`} onConfirm={disconnect} okText="Disconnect">
            <Button danger loading={busy}>
              Disconnect
            </Button>
          </Popconfirm>
        </>
      ) : pendingId ? (
        <>
          {devCode && (
            <Alert
              type="info"
              message={`Dev code: ${devCode}`}
              data-testid={`dev-code-${type.toLowerCase()}`}
            />
          )}
          <Input
            placeholder="6-digit code"
            aria-label={`${meta.title} verification code`}
            value={code}
            maxLength={6}
            onChange={(e) => setCode(e.target.value)}
          />
          <div className="flex gap-2">
            <Button type="primary" onClick={verify} loading={busy} disabled={code.length !== 6}>
              Verify
            </Button>
            <Button onClick={resend} disabled={busy}>
              Resend code
            </Button>
          </div>
        </>
      ) : (
        <>
          <Input
            placeholder={meta.placeholder}
            aria-label={`${meta.title} value`}
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <Button type="primary" onClick={link} loading={busy} disabled={!value.trim()}>
            Link
          </Button>
          {type === "WHATSAPP" && (
            <>
              <div className="flex items-center gap-2 my-1" aria-hidden>
                <span className="h-px flex-1 bg-border-warm" />
                <span className="text-[10px] uppercase tracking-wider text-charcoal-muted">or</span>
                <span className="h-px flex-1 bg-border-warm" />
              </div>
              <Button onClick={connectBusiness} loading={busy} data-testid="connect-wa-business">
                Connect WhatsApp Business
              </Button>
              <p className="text-xs text-charcoal-muted">
                Automates sending — the number becomes a WhatsApp Business
                number and stops working in the WhatsApp app.
              </p>
            </>
          )}
        </>
      )}
    </div>
  );
}
