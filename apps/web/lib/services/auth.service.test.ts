import { describe, expect, it } from "vitest";

process.env.DATABASE_URL ??=
  "postgresql://invitee:invitee@localhost:5432/invitee_dev";
process.env.BETTER_AUTH_SECRET ??= "test-secret-test-secret-test-secret";
process.env.BETTER_AUTH_URL ??= "http://localhost:3000";

describe("authService", () => {
  it("exposes the four domain methods", async () => {
    const { authService } = await import("./auth.service");
    expect(authService.getSession).toBeTypeOf("function");
    expect(authService.signIn).toBeTypeOf("function");
    expect(authService.signUp).toBeTypeOf("function");
    expect(authService.signOut).toBeTypeOf("function");
  });

  it("returns null session for anonymous headers", async () => {
    const { authService } = await import("./auth.service");
    const session = await authService.getSession(new Headers());
    expect(session).toBeNull();
  });
});
