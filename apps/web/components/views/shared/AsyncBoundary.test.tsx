import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import AsyncBoundary from "./AsyncBoundary";

describe("AsyncBoundary", () => {
  it("shows a skeleton while loading", () => {
    render(
      <AsyncBoundary loading>
        <p>content</p>
      </AsyncBoundary>
    );
    expect(screen.getByTestId("async-loading")).toBeInTheDocument();
    expect(screen.queryByText("content")).not.toBeInTheDocument();
  });

  it("shows the error with a working retry", () => {
    const onRetry = vi.fn();
    render(
      <AsyncBoundary error="boom" onRetry={onRetry}>
        <p>content</p>
      </AsyncBoundary>
    );
    expect(screen.getByText("boom")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(onRetry).toHaveBeenCalledOnce();
  });

  it("shows the empty state with custom text", () => {
    render(
      <AsyncBoundary empty emptyText="No guests yet">
        <p>content</p>
      </AsyncBoundary>
    );
    expect(screen.getByText("No guests yet")).toBeInTheDocument();
  });

  it("renders children when settled", () => {
    render(
      <AsyncBoundary>
        <p>content</p>
      </AsyncBoundary>
    );
    expect(screen.getByText("content")).toBeInTheDocument();
  });
});
