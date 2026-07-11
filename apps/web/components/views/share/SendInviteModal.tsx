"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Alert, Button, Checkbox, Input, Modal, Radio, Steps } from "antd";
import { ExternalLink } from "lucide-react";
import type { GuestDTO } from "@/lib/models/repositories/guest.repository";
import type { ChannelDTO } from "@/lib/models/repositories/channel.repository";
import type { InvitationDTO } from "@/lib/models/repositories/invitation.repository";
import { sendInvites } from "@/lib/actions/delivery";
import { inviteTemplatePreview } from "@/lib/services/whatsapp-templates";
import type { SendResult } from "@/lib/controllers/delivery.controller";
import MarkSentButton from "./MarkSentButton";

const DEFAULT_MESSAGE =
  "You're invited to {couple}'s wedding! View your invitation: {url}";

export default function SendInviteModal({
  slug,
  open,
  onClose,
  guests,
  channels,
  invitations,
}: {
  slug: string;
  open: boolean;
  onClose: () => void;
  guests: GuestDTO[];
  channels: ChannelDTO[];
  invitations: InvitationDTO[];
}) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [guestIds, setGuestIds] = useState<string[]>([]);
  const [channelId, setChannelId] = useState(channels[0]?.id);
  const [invitationId, setInvitationId] = useState(invitations[0]?.id);
  const [message, setMessage] = useState(DEFAULT_MESSAGE);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SendResult | null>(null);

  const channel = channels.find((c) => c.id === channelId);
  const needsEmail = channel?.type === "EMAIL";
  const isBusinessWa = channel?.type === "WHATSAPP" && channel.businessConnected;
  const invitation = invitations.find((i) => i.id === invitationId);
  const skippedPreview = useMemo(
    () =>
      guests.filter(
        (g) => guestIds.includes(g.id) && !(needsEmail ? g.email : g.phone)
      ),
    [guests, guestIds, needsEmail]
  );

  const reset = () => {
    setStep(0);
    setGuestIds([]);
    setMessage(DEFAULT_MESSAGE);
    setResult(null);
    setError(null);
  };

  const close = () => {
    reset();
    onClose();
    router.refresh();
  };

  const send = async () => {
    if (!channelId || !invitationId) return;
    setSending(true);
    setError(null);
    try {
      const sendResult = await sendInvites(slug, {
        invitationId,
        guestIds,
        channelId,
        message,
      });
      setResult(sendResult);
      setStep(3);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Sending failed.");
    } finally {
      setSending(false);
    }
  };

  return (
    <Modal
      title="Send invitations"
      open={open}
      onCancel={close}
      footer={null}
      width={620}
      destroyOnHidden
    >
      <Steps
        size="small"
        current={step}
        items={[
          { title: "Guests" },
          { title: "Channel" },
          { title: "Review" },
          { title: "Send" },
        ]}
        className="!my-4"
      />

      {error && <Alert type="error" message={error} showIcon className="!mb-3" />}

      {step === 0 && (
        <div>
          {invitations.length === 0 ? (
            <Alert
              type="warning"
              message="Design an invitation in the Studio first."
              showIcon
            />
          ) : (
            <>
              <Checkbox
                className="!mb-2"
                checked={guestIds.length === guests.length && guests.length > 0}
                onChange={(e) =>
                  setGuestIds(e.target.checked ? guests.map((g) => g.id) : [])
                }
              >
                Select all ({guests.length})
              </Checkbox>
              <ul className="max-h-64 overflow-y-auto flex flex-col gap-1">
                {guests.map((g) => (
                  <li key={g.id}>
                    <Checkbox
                      checked={guestIds.includes(g.id)}
                      onChange={(e) =>
                        setGuestIds((prev) =>
                          e.target.checked
                            ? [...prev, g.id]
                            : prev.filter((id) => id !== g.id)
                        )
                      }
                    >
                      {g.name}
                      <span className="text-charcoal-muted text-xs ml-2">
                        {g.email ?? g.phone ?? "no contact"}
                      </span>
                    </Checkbox>
                  </li>
                ))}
              </ul>
              <Button
                type="primary"
                className="!mt-4"
                disabled={guestIds.length === 0}
                onClick={() => setStep(1)}
              >
                Next
              </Button>
            </>
          )}
        </div>
      )}

      {step === 1 && (
        <div className="flex flex-col gap-4">
          <Radio.Group
            value={channelId}
            onChange={(e) => setChannelId(e.target.value)}
            className="flex flex-col gap-2"
          >
            {channels.map((c) => (
              <Radio key={c.id} value={c.id}>
                {c.type === "WHATSAPP" ? "WhatsApp" : c.type === "SMS" ? "SMS" : "Email"}{" "}
                — {c.value}
              </Radio>
            ))}
          </Radio.Group>
          {invitations.length > 1 && (
            <Radio.Group
              value={invitationId}
              onChange={(e) => setInvitationId(e.target.value)}
              className="flex flex-col gap-2"
            >
              {invitations.map((inv) => (
                <Radio key={inv.id} value={inv.id}>
                  {inv.content.partner1} &amp; {inv.content.partner2} invitation
                </Radio>
              ))}
            </Radio.Group>
          )}
          <div className="flex gap-2">
            <Button onClick={() => setStep(0)}>Back</Button>
            <Button type="primary" onClick={() => setStep(2)}>
              Next
            </Button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="flex flex-col gap-3">
          {isBusinessWa ? (
            <Alert
              type="info"
              showIcon
              data-testid="template-note"
              message="Sent with your approved WhatsApp template"
              description={inviteTemplatePreview(
                invitation
                  ? `${invitation.content.partner1} & ${invitation.content.partner2}`
                  : "the couple"
              )}
            />
          ) : (
            <>
              <Input.TextArea
                rows={3}
                aria-label="Invite message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <p className="text-xs text-charcoal-muted">
                {"{couple}"} and {"{url}"} are replaced per guest.
              </p>
            </>
          )}
          {skippedPreview.length > 0 && (
            <Alert
              type="warning"
              showIcon
              message={`${skippedPreview.length} guest${skippedPreview.length === 1 ? "" : "s"} will be skipped — no ${needsEmail ? "email" : "phone number"}`}
              data-testid="skip-warning"
            />
          )}
          <div className="flex gap-2">
            <Button onClick={() => setStep(1)}>Back</Button>
            <Button type="primary" loading={sending} onClick={send}>
              Send {guestIds.length - skippedPreview.length} invite
              {guestIds.length - skippedPreview.length === 1 ? "" : "s"}
            </Button>
          </div>
        </div>
      )}

      {step === 3 && result && (
        <div className="flex flex-col gap-3" data-testid="send-result">
          <Alert
            type="success"
            showIcon
            message={`${result.sent} invitation${result.sent === 1 ? "" : "s"} ${
              result.links.length > 0 ? "ready" : "sent"
            }${result.skipped.length ? ` · ${result.skipped.length} skipped` : ""}`}
          />
          {result.links.length > 0 && (
            <>
              <p className="text-sm text-charcoal-muted">
                Open each chat, send the message, then mark it sent:
              </p>
              <ul className="flex flex-col gap-2">
                {result.links.map((l) => (
                  <li key={l.deliveryId} className="flex items-center gap-3">
                    <span className="flex-1 font-medium">{l.guestName}</span>
                    <a href={l.link} target="_blank" rel="noopener noreferrer">
                      <Button icon={<ExternalLink size={14} />}>Open chat</Button>
                    </a>
                    <MarkSentButton slug={slug} deliveryId={l.deliveryId} />
                  </li>
                ))}
              </ul>
            </>
          )}
          <Button type="primary" onClick={close}>
            Done
          </Button>
        </div>
      )}
    </Modal>
  );
}
