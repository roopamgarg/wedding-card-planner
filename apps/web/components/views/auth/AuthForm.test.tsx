import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import AuthForm from "./AuthForm";
import { signInWithGoogle } from "@/lib/services/auth.client";

vi.mock("@/lib/actions/auth", () => ({
  signInAction: vi.fn(async () => ({ error: null })),
  signUpAction: vi.fn(async () => ({ error: null })),
}));
vi.mock("@/lib/services/auth.client", () => ({
  signInWithGoogle: vi.fn(async () => ({})),
}));

const google = vi.mocked(signInWithGoogle);

describe("AuthForm — Google (INV-067)", () => {
  beforeEach(() => vi.clearAllMocks());

  it("hides the Google button when not configured", () => {
    render(<AuthForm mode="login" />);
    expect(
      screen.queryByRole("button", { name: /Continue with Google/ })
    ).not.toBeInTheDocument();
  });

  it("shows the button in both modes when enabled", () => {
    const { unmount } = render(<AuthForm mode="login" googleEnabled />);
    expect(
      screen.getByRole("button", { name: /Continue with Google/ })
    ).toBeInTheDocument();
    unmount();

    render(<AuthForm mode="signup" googleEnabled />);
    expect(
      screen.getByRole("button", { name: /Continue with Google/ })
    ).toBeInTheDocument();
  });

  it("clicking delegates with the safe callback (default /weddings)", () => {
    render(<AuthForm mode="login" googleEnabled />);
    fireEvent.click(screen.getByRole("button", { name: /Continue with Google/ }));
    expect(google).toHaveBeenCalledWith("/weddings");
  });

  it("honors a safe redirect target and rejects protocol-relative ones", () => {
    const { unmount } = render(
      <AuthForm mode="login" googleEnabled redirectTo="/onboarding" />
    );
    fireEvent.click(screen.getByRole("button", { name: /Continue with Google/ }));
    expect(google).toHaveBeenCalledWith("/onboarding");
    unmount();

    render(<AuthForm mode="login" googleEnabled redirectTo="//evil.example" />);
    fireEvent.click(screen.getByRole("button", { name: /Continue with Google/ }));
    expect(google).toHaveBeenLastCalledWith("/weddings");
  });
});
