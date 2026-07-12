import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { App } from "antd";
import Editor from "./Editor";
import { saveInvitationContent } from "@/lib/actions/invitations";

vi.mock("@/lib/actions/invitations", () => ({
  saveInvitationContent: vi.fn(async () => ({})),
}));

const save = vi.mocked(saveInvitationContent);

const template = {
  id: "t1",
  slug: "wedding",
  name: "Wedding Theme",
  description: null,
  previewUrl: "/wedding_invite.png",
  config: {
    colors: { primary: "#800020", background: "#fbf9f5", accent: "#cca730" },
    allowedColors: ["#800020", "#570013"],
  },
};

const invitation = {
  id: "inv-1",
  templateId: "t1",
  status: "DRAFT" as const,
  content: { partner1: "Priya", partner2: "Rahul" },
  updatedAt: new Date(),
};

function renderEditor() {
  return render(
    <App>
      <Editor slug="s" invitation={invitation} template={template} />
    </App>
  );
}

describe("Editor", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });

  it("reflects edits in the live preview immediately", () => {
    renderEditor();
    fireEvent.change(screen.getByLabelText("Venue"), {
      target: { value: "Sky Lounge" },
    });
    expect(screen.getByTestId("invite-card")).toHaveTextContent("Sky Lounge");
  });

  it("debounces auto-save and reports Saved", async () => {
    renderEditor();
    fireEvent.change(screen.getByLabelText("Partner 1 name"), {
      target: { value: "Priyanka" },
    });
    expect(screen.getByTestId("save-indicator")).toHaveTextContent("Unsaved changes");

    vi.advanceTimersByTime(900);
    await waitFor(() => expect(save).toHaveBeenCalledTimes(1));
    expect(save).toHaveBeenCalledWith(
      "s",
      "inv-1",
      expect.objectContaining({ partner1: "Priyanka" })
    );
    await waitFor(() =>
      expect(screen.getByTestId("save-indicator")).toHaveTextContent("Saved")
    );
  });

  it("palette selection is constrained to template colors and updates preview", () => {
    renderEditor();
    const swatches = screen.getAllByRole("radio");
    expect(swatches).toHaveLength(2);
    fireEvent.click(screen.getByLabelText("Primary color #570013"));
    expect(screen.getByText("Priya")).toHaveStyle({ color: "#570013" });
  });
});
