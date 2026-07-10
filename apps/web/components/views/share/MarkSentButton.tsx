"use client";

import { useState } from "react";
import { Button } from "antd";
import { Check } from "lucide-react";
import { markDeliverySent } from "@/lib/actions/delivery";

// INV-054: return path after the wa.me / sms: handoff.
export default function MarkSentButton({
  slug,
  deliveryId,
}: {
  slug: string;
  deliveryId: string;
}) {
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");

  const confirm = async () => {
    setState("busy");
    try {
      await markDeliverySent(slug, deliveryId);
      setState("done");
    } catch {
      setState("idle");
    }
  };

  return state === "done" ? (
    <Button disabled icon={<Check size={14} />}>
      Sent
    </Button>
  ) : (
    <Button type="primary" loading={state === "busy"} onClick={confirm}>
      I sent it
    </Button>
  );
}
