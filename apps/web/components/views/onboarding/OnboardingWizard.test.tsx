import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import OnboardingWizard from "./OnboardingWizard";

vi.mock("@/lib/actions/wedding", () => ({
  createWeddingAction: vi.fn(async () => ({ error: null })),
}));

function fillCouple() {
  fireEvent.change(screen.getByLabelText("Partner 1 name"), {
    target: { value: "Priya" },
  });
  fireEvent.change(screen.getByLabelText("Partner 2 name"), {
    target: { value: "Rahul" },
  });
}

describe("OnboardingWizard", () => {
  it("blocks Next until both partner names are set", () => {
    render(<OnboardingWizard />);
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
    fillCouple();
    expect(screen.getByRole("button", { name: "Next" })).toBeEnabled();
  });

  it("updates the live preview as names are typed", () => {
    render(<OnboardingWizard />);
    fillCouple();
    const preview = screen.getByTestId("invite-preview");
    expect(preview).toHaveTextContent("Priya");
    expect(preview).toHaveTextContent("Rahul");
  });

  it("navigates steps and preserves state on Back", () => {
    render(<OnboardingWizard />);
    fillCouple();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByLabelText("Include Haldi")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByLabelText("Partner 1 name")).toHaveValue("Priya");
  });

  it("reaches the theme step with Create Wedding submit", () => {
    render(<OnboardingWizard />);
    fillCouple();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByRole("radiogroup", { name: "Theme" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Create Wedding" })
    ).toBeInTheDocument();
  });
});
