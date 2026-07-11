import { afterEach, describe, expect, it, vi } from "vitest";

// INV-066: provider registered only when credentials exist.
describe("isGoogleAuthEnabled", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("is true when both credentials are set", async () => {
    vi.stubEnv("GOOGLE_CLIENT_ID", "id");
    vi.stubEnv("GOOGLE_CLIENT_SECRET", "secret");
    const { isGoogleAuthEnabled } = await import("./auth.service");
    expect(isGoogleAuthEnabled()).toBe(true);
  });

  it("is false when either credential is missing", async () => {
    vi.stubEnv("GOOGLE_CLIENT_ID", "id");
    vi.stubEnv("GOOGLE_CLIENT_SECRET", "");
    const { isGoogleAuthEnabled } = await import("./auth.service");
    expect(isGoogleAuthEnabled()).toBe(false);
  });
});
