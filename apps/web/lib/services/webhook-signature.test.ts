import { describe, expect, it } from "vitest";
import { createHmac } from "crypto";
import { verifyMetaSignature, verifyWebhookSignature } from "./webhook-signature";

const secretRaw = Buffer.from("test-secret-bytes").toString("base64");
const secret = `whsec_${secretRaw}`;

function sign(id: string, timestamp: string, payload: string): string {
  const mac = createHmac("sha256", Buffer.from(secretRaw, "base64"))
    .update(`${id}.${timestamp}.${payload}`)
    .digest("base64");
  return `v1,${mac}`;
}

describe("verifyWebhookSignature", () => {
  const id = "msg_1";
  const timestamp = "1720000000";
  const payload = '{"type":"email.delivered"}';

  it("accepts a valid signature", () => {
    expect(
      verifyWebhookSignature({
        secret,
        id,
        timestamp,
        payload,
        signatureHeader: sign(id, timestamp, payload),
      })
    ).toBe(true);
  });

  it("accepts when a valid signature is among several", () => {
    const header = `v1,bogus ${sign(id, timestamp, payload)}`;
    expect(
      verifyWebhookSignature({ secret, id, timestamp, payload, signatureHeader: header })
    ).toBe(true);
  });

  it("rejects a tampered payload", () => {
    expect(
      verifyWebhookSignature({
        secret,
        id,
        timestamp,
        payload: '{"type":"email.opened"}',
        signatureHeader: sign(id, timestamp, payload),
      })
    ).toBe(false);
  });

  it("rejects a wrong secret", () => {
    expect(
      verifyWebhookSignature({
        secret: `whsec_${Buffer.from("other").toString("base64")}`,
        id,
        timestamp,
        payload,
        signatureHeader: sign(id, timestamp, payload),
      })
    ).toBe(false);
  });
});

describe("verifyMetaSignature (INV-071)", () => {
  const secret = "meta-app-secret";
  const payload = '{"entry":[]}';
  const header =
    "sha256=" + createHmac("sha256", secret).update(payload).digest("hex");

  it("accepts a valid X-Hub-Signature-256", () => {
    expect(
      verifyMetaSignature({ secret, payload, signatureHeader: header })
    ).toBe(true);
  });

  it("rejects tampered payloads and wrong secrets", () => {
    expect(
      verifyMetaSignature({ secret, payload: "{}", signatureHeader: header })
    ).toBe(false);
    expect(
      verifyMetaSignature({ secret: "other", payload, signatureHeader: header })
    ).toBe(false);
  });
});
