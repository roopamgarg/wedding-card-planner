import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { App } from "antd";
import AccessMatrix from "./AccessMatrix";
import { toggleGuestEventAccess } from "@/lib/actions/guests";

vi.mock("@/lib/actions/guests", () => ({
  toggleGuestEventAccess: vi.fn(async () => true),
}));

const toggleAction = vi.mocked(toggleGuestEventAccess);

const events = [
  { id: "ev-1", name: "Haldi", date: null, startTime: null, venue: null, active: true, sortOrder: 0 },
  { id: "ev-2", name: "Wedding", date: null, startTime: null, venue: null, active: true, sortOrder: 1 },
];

const guests = [
  { id: "g1", name: "Asha", phone: null, email: null, circleId: null, circleName: null, eventIds: ["ev-1"] },
  { id: "g2", name: "Raj", phone: null, email: null, circleId: null, circleName: null, eventIds: [] },
];

function renderMatrix() {
  return render(
    <App>
      <AccessMatrix slug="s" initialGuests={guests} events={events} />
    </App>
  );
}

describe("AccessMatrix", () => {
  beforeEach(() => vi.clearAllMocks());

  it("renders a cell per guest×event with current access", () => {
    renderMatrix();
    const matrix = screen.getByTestId("access-matrix");
    expect(within(matrix).getByLabelText("Asha invited to Haldi")).toBeChecked();
    expect(within(matrix).getByLabelText("Raj invited to Haldi")).not.toBeChecked();
  });

  it("toggles optimistically and persists via the action", async () => {
    renderMatrix();
    const cell = within(screen.getByTestId("access-matrix")).getByLabelText(
      "Raj invited to Haldi"
    );
    fireEvent.click(cell);
    expect(cell).toBeChecked(); // optimistic — before the action resolves
    await waitFor(() =>
      expect(toggleAction).toHaveBeenCalledWith("s", "g2", "ev-1", true)
    );
  });

  it("rolls back the cell when the action fails", async () => {
    toggleAction.mockRejectedValueOnce(new Error("boom"));
    renderMatrix();
    const cell = within(screen.getByTestId("access-matrix")).getByLabelText(
      "Raj invited to Wedding"
    );
    fireEvent.click(cell);
    await waitFor(() => expect(cell).not.toBeChecked());
  });

  it("bulk select-all invites every guest to the event", async () => {
    renderMatrix();
    fireEvent.click(screen.getByLabelText("Select all for Wedding"));
    await waitFor(() => expect(toggleAction).toHaveBeenCalledTimes(2));
    expect(toggleAction).toHaveBeenCalledWith("s", "g1", "ev-2", true);
    expect(toggleAction).toHaveBeenCalledWith("s", "g2", "ev-2", true);
  });

  it("undo reverses the last change", async () => {
    renderMatrix();
    const matrix = screen.getByTestId("access-matrix");
    fireEvent.click(within(matrix).getByLabelText("Raj invited to Haldi"));
    await waitFor(() => expect(toggleAction).toHaveBeenCalledTimes(1));

    fireEvent.click(screen.getByRole("button", { name: /Undo last change/ }));
    await waitFor(() =>
      expect(toggleAction).toHaveBeenLastCalledWith("s", "g2", "ev-1", false)
    );
  });

  it("renders the mobile card stack alongside", () => {
    renderMatrix();
    const mobile = screen.getByTestId("access-matrix-mobile");
    expect(within(mobile).getByText("Asha")).toBeInTheDocument();
  });
});
