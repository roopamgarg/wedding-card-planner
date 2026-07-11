"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { App, Button, Input, Modal, Popconfirm } from "antd";
import { ExternalLink } from "lucide-react";
import type { DeliveryDTO } from "@/lib/models/repositories/delivery.repository";
import { cancelDelivery, resendDelivery } from "@/lib/actions/delivery";
import type { SendResult } from "@/lib/controllers/delivery.controller";
import MarkSentButton from "./MarkSentButton";

const DEFAULT_MESSAGE =
  "You're invited to {couple}'s wedding! View your invitation: {url}";

// INV-061: per-row recovery — cancel a pending delivery, or resend with
// an edited message.
export default function RecoveryActions({
  slug,
  delivery,
}: {
  slug: string;
  delivery: DeliveryDTO;
}) {
  const router = useRouter();
  const { message: toast } = App.useApp();
  const [resendOpen, setResendOpen] = useState(false);
  const [message, setMessage] = useState(DEFAULT_MESSAGE);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SendResult | null>(null);

  const pending = delivery.status === "queued" || delivery.status === "link_ready";

  const cancel = async () => {
    await cancelDelivery(slug, delivery.id);
    router.refresh();
  };

  const resend = async () => {
    setBusy(true);
    try {
      const sendResult = await resendDelivery(slug, delivery.id, message);
      setResult(sendResult);
      if (sendResult.links.length === 0) {
        toast.success(`Invitation resent to ${delivery.guestName}`);
        setResendOpen(false);
        router.refresh();
      }
    } catch {
      toast.error("Resend failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex gap-2">
      <Button size="small" onClick={() => setResendOpen(true)}>
        Resend
      </Button>
      {pending && (
        <Popconfirm title="Cancel this delivery?" onConfirm={cancel} okText="Cancel it">
          <Button size="small" danger>
            Cancel
          </Button>
        </Popconfirm>
      )}

      <Modal
        title={`Resend to ${delivery.guestName}`}
        open={resendOpen}
        onCancel={() => {
          setResendOpen(false);
          setResult(null);
          router.refresh();
        }}
        footer={null}
        destroyOnHidden
      >
        {result && result.links.length > 0 ? (
          <div className="flex flex-col gap-3" data-testid="resend-result">
            {result.links.map((l) => (
              <div key={l.deliveryId} className="flex items-center gap-3">
                <span className="flex-1">{l.guestName}</span>
                <a href={l.link} target="_blank" rel="noopener noreferrer">
                  <Button icon={<ExternalLink size={14} />}>Open chat</Button>
                </a>
                <MarkSentButton slug={slug} deliveryId={l.deliveryId} />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <Input.TextArea
              rows={3}
              aria-label="Resend message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <Button type="primary" loading={busy} onClick={resend}>
              Resend invitation
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}
