import { NextRequest, NextResponse } from "next/server";
import { verifyWebhookSignature } from "@/lib/services/webhook-signature";
import { DeliveryController } from "@/lib/controllers/delivery.controller";

const EVENT_MAP: Record<string, "delivered" | "opened"> = {
  "email.delivered": "delivered",
  "email.opened": "opened",
};

export async function POST(request: NextRequest) {
  const payload = await request.text();
  const secret = process.env.RESEND_WEBHOOK_SECRET;

  if (secret) {
    const ok = verifyWebhookSignature({
      secret,
      id: request.headers.get("svix-id") ?? "",
      timestamp: request.headers.get("svix-timestamp") ?? "",
      payload,
      signatureHeader: request.headers.get("svix-signature") ?? "",
    });
    if (!ok) {
      return NextResponse.json({ error: "invalid signature" }, { status: 401 });
    }
  } else if (process.env.NODE_ENV === "production") {
    console.error("RESEND_WEBHOOK_SECRET is not set — rejecting webhook");
    return NextResponse.json({ error: "webhook not configured" }, { status: 503 });
  }

  let body: { type?: string; data?: { email_id?: string } };
  try {
    body = JSON.parse(payload);
  } catch {
    return NextResponse.json({ error: "invalid payload" }, { status: 400 });
  }

  const event = EVENT_MAP[body.type ?? ""];
  const emailId = body.data?.email_id;
  if (!event || !emailId) {
    return NextResponse.json({ ignored: true }); // unrelated event type
  }

  const handled = await DeliveryController.handleProviderEvent(emailId, event);
  if (!handled) {
    // Dead-letter: unknown message id — log for investigation, ack to stop retries.
    console.error(`[resend-webhook] dead-letter: unknown email_id ${emailId} (${body.type})`);
  }
  return NextResponse.json({ ok: true });
}
