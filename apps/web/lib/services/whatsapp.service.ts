import { normalizePhone } from "./phone";

/** wa.me deep link — the user completes the send in their WhatsApp app. */
export const whatsappService = {
  buildInviteLink(params: { phone: string; message: string }): string {
    const digits = normalizePhone(params.phone).replace(/^\+/, "");
    return `https://wa.me/${digits}?text=${encodeURIComponent(params.message)}`;
  },
};
