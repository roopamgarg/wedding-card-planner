import { ServiceError } from "./errors";

/** Normalizes to +<digits>; throws for anything that can't be a phone number. */
export function normalizePhone(raw: string): string {
  const cleaned = raw.replace(/[\s-]+/g, "");
  if (!/^\+?\d{7,15}$/.test(cleaned)) {
    throw new ServiceError("phone", `Invalid phone number: ${raw}`);
  }
  return cleaned.startsWith("+") ? cleaned : `+${cleaned}`;
}
