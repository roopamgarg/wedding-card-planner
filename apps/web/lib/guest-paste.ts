export type ParsedGuest = { name: string; phone?: string; email?: string };
export type PasteParseResult = { guests: ParsedGuest[]; skipped: string[] };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[\d\s-]{7,15}$/;

/**
 * Parses clipboard text — one guest per line, fields separated by tabs
 * (spreadsheet paste) or commas. Name is required; phone/email are
 * detected by shape in any order. Malformed lines are reported, not dropped
 * silently.
 */
export function parseGuestPaste(text: string): PasteParseResult {
  const guests: ParsedGuest[] = [];
  const skipped: string[] = [];

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;

    const fields = line.split(line.includes("\t") ? "\t" : ",").map((f) => f.trim());
    const guest: ParsedGuest = { name: "" };
    const nameParts: string[] = [];

    for (const field of fields) {
      if (!field) continue;
      if (EMAIL_RE.test(field)) guest.email = field;
      else if (PHONE_RE.test(field)) guest.phone = field.replace(/[\s-]+/g, "");
      else nameParts.push(field);
    }
    guest.name = nameParts.join(" ").trim();

    if (guest.name) guests.push(guest);
    else skipped.push(line);
  }

  return { guests, skipped };
}
