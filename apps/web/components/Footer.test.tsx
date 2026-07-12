import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Footer from "./Footer";

describe("Footer", () => {
  it("renders the copyright line for the current year", () => {
    render(<Footer />);
    expect(
      screen.getByText(
        `© ${new Date().getFullYear()} Invitee. All rights reserved.`
      )
    ).toBeInTheDocument();
  });
});
