"use client";

import { useMemo, useState } from "react";
import { Alert, Input, Modal } from "antd";
import { parseGuestPaste } from "@/lib/guest-paste";
import { bulkAddGuests } from "@/lib/actions/guests";

export default function PasteImportModal({
  slug,
  open,
  onClose,
  onImported,
}: {
  slug: string;
  open: boolean;
  onClose: () => void;
  onImported: () => void;
}) {
  const [text, setText] = useState("");
  const [saving, setSaving] = useState(false);
  const parsed = useMemo(() => parseGuestPaste(text), [text]);

  const confirm = async () => {
    setSaving(true);
    try {
      await bulkAddGuests(slug, parsed.guests);
      setText("");
      onImported();
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      title="Paste guests from a spreadsheet"
      open={open}
      onCancel={onClose}
      onOk={confirm}
      okText={`Add ${parsed.guests.length} guests`}
      okButtonProps={{ disabled: parsed.guests.length === 0, loading: saving }}
      destroyOnHidden
    >
      <p className="text-charcoal-muted text-sm mb-3">
        One guest per line — name plus optional phone/email, separated by commas
        or tabs (paste straight from a spreadsheet).
      </p>
      <Input.TextArea
        rows={8}
        aria-label="Guest list paste area"
        placeholder={"Asha Kapoor, +91 98765 43210\nNeha Sharma\tneha@example.com"}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      {text.trim() && (
        <p className="text-sm mt-3" data-testid="paste-preview">
          <strong>{parsed.guests.length}</strong> guests detected
          {parsed.skipped.length > 0 && (
            <> · {parsed.skipped.length} lines skipped (no name found)</>
          )}
        </p>
      )}
      {parsed.skipped.length > 0 && (
        <Alert
          className="!mt-2"
          type="warning"
          message={`Skipped: ${parsed.skipped.slice(0, 3).join(" · ")}${parsed.skipped.length > 3 ? " …" : ""}`}
        />
      )}
    </Modal>
  );
}
