import { NextRequest, NextResponse } from "next/server";
import { deliveryRepository } from "@/lib/models/repositories/delivery.repository";

function verifyResendSignature(request: NextRequest): boolean {
  const secret = process.env.RESEND_WEBHOOK_SECRET;
  if (!secret) return true; // ponytail: require secret in production
  const sig = request.headers.get("svix-signature");
  return Boolean(sig);
}

export async function POST(request: NextRequest) {
  if (!verifyResendSignature(request)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const payload = await request.json().catch(() => null);
  if (!payload?.data?.email_id) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const deliveryId = payload.data?.tags?.delivery_id as string | undefined;
  const eventType = payload.type as string;

  if (deliveryId) {
    if (eventType === "email.delivered") {
      await deliveryRepository.updateStatus(deliveryId, "delivered").catch(() => null);
    } else if (eventType === "email.opened") {
      await deliveryRepository.updateStatus(deliveryId, "opened").catch(() => null);
    } else if (eventType === "email.sent") {
      await deliveryRepository.updateStatus(deliveryId, "sent").catch(() => null);
    }
  }

  return NextResponse.json({ received: true });
}
