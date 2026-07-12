import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import WeddingCards from "./WeddingCards";

const weddings = [
  {
    id: "w1",
    slug: "priya-and-rahul",
    partner1: "Priya",
    partner2: "Rahul",
    date: new Date("2026-12-12"),
    themeId: null,
    ownerId: "me",
  },
  {
    id: "w2",
    slug: "asha-and-vikram",
    partner1: "Asha",
    partner2: "Vikram",
    date: null,
    themeId: null,
    ownerId: "someone-else",
  },
];

describe("WeddingCards", () => {
  it("renders a card per wedding linking to its dashboard", () => {
    render(<WeddingCards weddings={weddings} userId="me" />);
    expect(screen.getByTestId("wedding-card-priya-and-rahul")).toHaveAttribute(
      "href",
      "/w/priya-and-rahul/dashboard"
    );
    expect(screen.getByText("Priya")).toBeInTheDocument();
    expect(screen.getByText("Date to be determined")).toBeInTheDocument();
  });

  it("badges co-planner weddings only", () => {
    render(<WeddingCards weddings={weddings} userId="me" />);
    const coPlannerCard = screen.getByTestId("wedding-card-asha-and-vikram");
    expect(coPlannerCard).toHaveTextContent("Co-planner");
    expect(screen.getByTestId("wedding-card-priya-and-rahul")).not.toHaveTextContent(
      "Co-planner"
    );
  });

  it("always offers the plan-another card", () => {
    render(<WeddingCards weddings={weddings} userId="me" />);
    expect(screen.getByRole("link", { name: /Plan another wedding/ })).toHaveAttribute(
      "href",
      "/onboarding"
    );
  });
});
