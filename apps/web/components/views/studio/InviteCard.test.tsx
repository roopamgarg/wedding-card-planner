import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import InviteCard from "./InviteCard";

const config = {
  colors: { primary: "#800020", background: "#fbf9f5", accent: "#cca730" },
  allowedColors: ["#800020", "#570013"],
};

describe("InviteCard", () => {
  it("renders couple, date, venue, and message", () => {
    render(
      <InviteCard
        config={config}
        content={{
          partner1: "Priya",
          partner2: "Rahul",
          date: "12 December 2026",
          venue: "The Grand Heritage Palace",
          message: "Join us as we begin our forever.",
        }}
      />
    );
    expect(screen.getByText("Priya")).toBeInTheDocument();
    expect(screen.getByText("Rahul")).toBeInTheDocument();
    expect(screen.getByText("12 December 2026")).toBeInTheDocument();
    expect(screen.getByText("The Grand Heritage Palace")).toBeInTheDocument();
    expect(screen.getByText("Join us as we begin our forever.")).toBeInTheDocument();
  });

  it("survives missing optional fields with sensible fallbacks", () => {
    render(<InviteCard config={config} content={{ partner1: "", partner2: "" }} />);
    expect(screen.getByText("Partner 1")).toBeInTheDocument();
    expect(screen.getByText("Date to be determined")).toBeInTheDocument();
  });

  it("uses the content primaryColor override, else the template primary", () => {
    render(
      <InviteCard
        config={config}
        content={{ partner1: "A", partner2: "B", primaryColor: "#570013" }}
      />
    );
    expect(screen.getByText("A")).toHaveStyle({ color: "#570013" });
  });
});
