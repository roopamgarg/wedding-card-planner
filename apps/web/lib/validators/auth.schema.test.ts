import { describe, expect, it } from "vitest";
import { loginSchema, signupSchema } from "./auth.schema";

describe("auth schemas", () => {
  it("accepts valid login input", () => {
    expect(
      loginSchema.safeParse({ email: "a@b.com", password: "longenough" }).success
    ).toBe(true);
  });

  it("rejects a malformed email", () => {
    const r = loginSchema.safeParse({ email: "nope", password: "longenough" });
    expect(r.success).toBe(false);
    expect(r.error?.issues[0].message).toMatch(/valid email/);
  });

  it("rejects a short password", () => {
    const r = loginSchema.safeParse({ email: "a@b.com", password: "short" });
    expect(r.success).toBe(false);
    expect(r.error?.issues[0].message).toMatch(/8 characters/);
  });

  it("signup additionally requires a name", () => {
    const r = signupSchema.safeParse({ email: "a@b.com", password: "longenough" });
    expect(r.success).toBe(false);
    expect(
      signupSchema.safeParse({
        name: "Priya",
        email: "a@b.com",
        password: "longenough",
      }).success
    ).toBe(true);
  });
});
