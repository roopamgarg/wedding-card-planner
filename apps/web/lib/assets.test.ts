import { describe, expect, it } from "vitest";
import { asset } from "./assets";

describe("asset", () => {
  it("returns rooted path unchanged", () => {
    expect(asset("/haldi_invite.png")).toBe("/haldi_invite.png");
  });

  it("prefixes bare paths with a slash", () => {
    expect(asset("haldi_invite.png")).toBe("/haldi_invite.png");
  });
});
