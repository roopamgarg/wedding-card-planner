import { normalizePhone } from "./phone";

/** sms: deep link (MVP — Twilio deferred post-MVP). */
export const smsService = {
  buildSmsLink(params: { phone: string; body: string }): string {
    return `sms:${normalizePhone(params.phone)}?body=${encodeURIComponent(params.body)}`;
  },
};
