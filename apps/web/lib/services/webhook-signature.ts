import { createHmac, timingSafeEqual } from "crypto";

/**
 * Verifies Meta's X-Hub-Signature-256 header:
 * `sha256=<hex HMAC of the raw payload with the app secret>`.
 */
export function verifyMetaSignature(params: {
  secret: string;
  payload: string;
  signatureHeader: string;
}): boolean {
  const expected =
    "sha256=" +
    createHmac("sha256", params.secret).update(params.payload).digest("hex");
  const a = Buffer.from(params.signatureHeader);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * Verifies a Svix-style webhook signature (Resend uses Svix signing):
 * HMAC-SHA256 over `${id}.${timestamp}.${payload}` with the whsec_ secret,
 * compared against any of the space-separated `v1,<sig>` entries.
 */
export function verifyWebhookSignature(params: {
  secret: string;
  id: string;
  timestamp: string;
  payload: string;
  signatureHeader: string;
}): boolean {
  const secretBytes = Buffer.from(params.secret.replace(/^whsec_/, ""), "base64");
  const expected = createHmac("sha256", secretBytes)
    .update(`${params.id}.${params.timestamp}.${params.payload}`)
    .digest("base64");

  return params.signatureHeader.split(" ").some((entry) => {
    const sig = entry.startsWith("v1,") ? entry.slice(3) : entry;
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    return a.length === b.length && timingSafeEqual(a, b);
  });
}
