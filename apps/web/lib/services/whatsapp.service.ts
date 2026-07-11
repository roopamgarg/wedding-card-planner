import { normalizePhone } from "./phone";
import { WhatsAppDeliveryError, type WhatsAppErrorCode } from "./errors";
import { buildInviteTemplate, type TemplateMessage } from "./whatsapp-templates";

export type SendTemplateParams = {
  phoneNumberId: string;
  accessToken: string;
  to: string;
  coupleNames: string;
  inviteUrl: string;
};

export type SentMessage = { wamid: string };

export type SignupExchangeResult = {
  accessToken: string;
  wabaId: string;
  phoneNumberId: string;
  displayPhone: string;
};

/** In-memory fake for tests/e2e (WHATSAPP_PROVIDER=fake). */
export const fakeWhatsAppOutbox: Array<{
  phoneNumberId: string;
  to: string;
  template: TemplateMessage;
  wamid: string;
}> = [];

function isFake() {
  return process.env.WHATSAPP_PROVIDER === "fake";
}

function graphVersion() {
  return process.env.META_GRAPH_VERSION ?? "v21.0";
}

function mapGraphError(status: number, body: { error?: { code?: number; message?: string } }): WhatsAppDeliveryError {
  const code = body.error?.code;
  const message = body.error?.message ?? `Graph API error (HTTP ${status})`;
  let mapped: WhatsAppErrorCode = "unknown";
  if (code === 190) mapped = "token_expired";
  else if (code === 4 || code === 80007 || code === 130429) mapped = "rate_limited";
  else if (code === 131026) mapped = "unregistered_recipient";
  return new WhatsAppDeliveryError(message, mapped);
}

export const whatsappService = {
  /** wa.me deep link — fallback for channels linked without Cloud API. */
  buildInviteLink(params: { phone: string; message: string }): string {
    const digits = normalizePhone(params.phone).replace(/^\+/, "");
    return `https://wa.me/${digits}?text=${encodeURIComponent(params.message)}`;
  },

  /** INV-068: business-initiated template send via the Cloud API. */
  async sendTemplateMessage(params: SendTemplateParams): Promise<SentMessage> {
    const to = normalizePhone(params.to).replace(/^\+/, "");
    const template = buildInviteTemplate({
      coupleNames: params.coupleNames,
      inviteUrl: params.inviteUrl,
    });

    if (isFake()) {
      // Deterministic wamid derived from the recipient so e2e can simulate
      // status webhooks for a known message id.
      const wamid = `wamid.fake.${to}`;
      fakeWhatsAppOutbox.push({
        phoneNumberId: params.phoneNumberId,
        to,
        template,
        wamid,
      });
      return { wamid };
    }

    const response = await fetch(
      `https://graph.facebook.com/${graphVersion()}/${params.phoneNumberId}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${params.accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to,
          type: "template",
          template,
        }),
      }
    );

    const body = await response.json().catch(() => ({}));
    if (!response.ok) throw mapGraphError(response.status, body);

    const wamid = body?.messages?.[0]?.id;
    if (!wamid) {
      throw new WhatsAppDeliveryError("Graph API returned no message id");
    }
    return { wamid };
  },

  /**
   * INV-069: exchanges the Embedded Signup code for a business token and
   * the connected number. Fake mode returns a deterministic connection so
   * every downstream flow is drivable locally and in e2e.
   */
  async exchangeSignupCode(code: string): Promise<SignupExchangeResult> {
    if (isFake()) {
      return {
        accessToken: `fake-wa-token-${code}`,
        wabaId: "fake-waba-1",
        phoneNumberId: "fake-phone-number-id",
        displayPhone: "+91 90000 00000",
      };
    }

    const tokenResponse = await fetch(
      `https://graph.facebook.com/${graphVersion()}/oauth/access_token?` +
        new URLSearchParams({
          client_id: process.env.META_APP_ID ?? "",
          client_secret: process.env.META_APP_SECRET ?? "",
          code,
        }),
      { method: "GET" }
    );
    const tokenBody = await tokenResponse.json().catch(() => ({}));
    if (!tokenResponse.ok || !tokenBody.access_token) {
      throw mapGraphError(tokenResponse.status, tokenBody);
    }
    const accessToken: string = tokenBody.access_token;

    // Resolve the WABA and its registered number.
    const wabaResponse = await fetch(
      `https://graph.facebook.com/${graphVersion()}/debug_token?input_token=${accessToken}&access_token=${process.env.META_APP_ID}|${process.env.META_APP_SECRET}`
    );
    const wabaBody = await wabaResponse.json().catch(() => ({}));
    const wabaId: string | undefined =
      wabaBody?.data?.granular_scopes?.find(
        (s: { scope: string; target_ids?: string[] }) =>
          s.scope === "whatsapp_business_management"
      )?.target_ids?.[0];
    if (!wabaId) {
      throw new WhatsAppDeliveryError("Could not resolve the WhatsApp Business Account");
    }

    const numbersResponse = await fetch(
      `https://graph.facebook.com/${graphVersion()}/${wabaId}/phone_numbers`,
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );
    const numbersBody = await numbersResponse.json().catch(() => ({}));
    const number = numbersBody?.data?.[0];
    if (!number?.id) {
      throw new WhatsAppDeliveryError("No phone number registered on the WABA yet");
    }

    return {
      accessToken,
      wabaId,
      phoneNumberId: number.id,
      displayPhone: number.display_phone_number ?? "",
    };
  },
};
