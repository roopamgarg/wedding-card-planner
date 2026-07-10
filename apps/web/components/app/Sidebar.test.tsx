import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Sidebar from "./Sidebar";

vi.mock("next/navigation", () => ({
  usePathname: () => "/w/my-wedding/guests",
}));

describe("Sidebar", () => {
  it("renders all nav items linking to the wedding slug", () => {
    render(<Sidebar slug="my-wedding" />);
    for (const label of [
      "Dashboard",
      "Events",
      "Guests",
      "Studio",
      "Share",
      "RSVP",
      "Settings",
    ]) {
      const link = screen.getByRole("link", { name: label });
      expect(link.getAttribute("href")).toMatch(/^\/w\/my-wedding\//);
    }
  });

  it("marks the current route as selected", () => {
    render(<Sidebar slug="my-wedding" />);
    const selected = document.querySelector(".ant-menu-item-selected");
    expect(selected?.textContent).toContain("Guests");
  });
});
