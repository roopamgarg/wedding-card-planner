import { describe, expect, it } from "vitest";
import { brand } from "./tokens";

// INV-015 acceptance: DESIGN.md token values applied.
describe("brand tokens", () => {
  it("matches heritage_modernity DESIGN.md", () => {
    expect(brand.primary).toBe("#800020");
    expect(brand.surface).toBe("#fbf9f5");
    expect(brand.goldContainer).toBe("#cca730");
    expect(brand.fontSerif).toContain("Playfair Display");
    expect(brand.fontSans).toContain("Inter");
  });
});
