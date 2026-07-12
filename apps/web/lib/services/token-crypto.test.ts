import { describe, expect, it } from "vitest";
import { decryptToken, encryptToken } from "./token-crypto";

describe("token-crypto (INV-069)", () => {
  it("round-trips a token", () => {
    const encrypted = encryptToken("EAAG-super-secret-business-token");
    expect(encrypted).not.toContain("super-secret");
    expect(decryptToken(encrypted)).toBe("EAAG-super-secret-business-token");
  });

  it("produces unique ciphertexts per call (fresh IV)", () => {
    expect(encryptToken("same")).not.toBe(encryptToken("same"));
  });

  it("rejects tampered ciphertext", () => {
    const parts = encryptToken("token").split(".");
    parts[2] = Buffer.from("tampered-data").toString("base64");
    expect(() => decryptToken(parts.join("."))).toThrow();
  });
});
