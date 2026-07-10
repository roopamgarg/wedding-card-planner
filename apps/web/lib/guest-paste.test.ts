import { describe, expect, it } from "vitest";
import { parseGuestPaste } from "./guest-paste";

describe("parseGuestPaste", () => {
  it("parses comma-separated name + phone", () => {
    const { guests, skipped } = parseGuestPaste("Asha Kapoor, +91 98765 43210");
    expect(guests).toEqual([{ name: "Asha Kapoor", phone: "+919876543210" }]);
    expect(skipped).toHaveLength(0);
  });

  it("parses tab-separated spreadsheet rows with email", () => {
    const { guests } = parseGuestPaste("Neha Sharma\tneha@example.com\nRaj Patel\t+919000000000");
    expect(guests).toEqual([
      { name: "Neha Sharma", email: "neha@example.com" },
      { name: "Raj Patel", phone: "+919000000000" },
    ]);
  });

  it("detects fields in any order", () => {
    const { guests } = parseGuestPaste("priya.p@example.com, Priya Patel");
    expect(guests[0]).toEqual({ name: "Priya Patel", email: "priya.p@example.com" });
  });

  it("reports lines without a name instead of dropping silently", () => {
    const { guests, skipped } = parseGuestPaste("+919876543210\nValid Name, +911234567890");
    expect(guests).toHaveLength(1);
    expect(skipped).toEqual(["+919876543210"]);
  });

  it("ignores blank lines", () => {
    const { guests } = parseGuestPaste("\nAsha\n\n\nRaj\n");
    expect(guests.map((g) => g.name)).toEqual(["Asha", "Raj"]);
  });
});
