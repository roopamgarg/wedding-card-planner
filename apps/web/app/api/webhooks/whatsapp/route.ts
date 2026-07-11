import { NextRequest, NextResponse } from "next/server";
import { verifyMetaSignature } from "@/lib/services/webhook-signature";
import { DeliveryController } from "@/lib/controllers/delivery.controller";

// Meta webhook verification handshake.
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  if (
    params.get("hub.mode") === "subscribe" &&
    params.get("hub.verify_token") === process.env.WA_VERIFY_TOKEN
  ) {
    return new NextResponse(params.get("hub.challenge") ?? "", { status: 200 });
  }
  return NextResponse.json({ error: "verification failed" }, { status: 403 });
}

const STATUS_MAP: Record<string, "sent" | "delivered" | "opened" | "failed"> = {
  sent: "sent",
  delivered: "delivered",
  read: "opened",
  failed: "failed",
};

type StatusEntry = { id?: string; status?: string };

export async function POST(request: NextRequest) {
  const payload = await request.text();
  const secret = process.env.META_APP_SECRET;

  if (secret) {
    const ok = verifyMetaSignature({
      secret,
      payload,
      signatureHeader: request.headers.get("x-hub-signature-256") ?? "",
    });
    if (!ok) {
      return NextResponse.json({ error: "invalid signature" }, { status: 401 });
    }
  } else if (process.env.NODE_ENV === "production") {
    console.error("META_APP_SECRET is not set — rejecting WhatsApp webhook");
    return NextResponse.json({ error: "webhook not configured" }, { status: 503 });
  }

  let body: {
    entry?: { changes?: { value?: { statuses?: StatusEntry[] } }[] }[];
  };
  try {
    body = JSON.parse(payload);
  } catch {
    return NextResponse.json({ error: "invalid payload" }, { status: 400 });
  }

  const statuses =
    body.entry?.flatMap(
      (entry) => entry.changes?.flatMap((change) => change.value?.statuses ?? []) ?? []
    ) ?? [];

  for (const status of statuses) {
    const event = STATUS_MAP[status.status ?? ""];
    if (!event || !status.id) continue;
    const handled = await DeliveryController.handleProviderEvent(status.id, event);
    if (!handled) {
      console.error(`[wa-webhook] dead-letter: unknown wamid ${status.id} (${status.status})`);
    }
  }
  return NextResponse.json({ ok: true });
}
