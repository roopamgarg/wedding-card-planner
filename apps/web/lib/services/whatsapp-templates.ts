// INV-070: business-initiated WhatsApp messages must use pre-approved
// templates. This is the single source for the invite template; register it
// in WhatsApp Manager per docs/whatsapp-setup.md.
export const INVITE_TEMPLATE = {
  name: process.env.WA_INVITE_TEMPLATE_NAME ?? "invitee_wedding_invite",
  language: process.env.WA_INVITE_TEMPLATE_LANG ?? "en",
  // Body registered with Meta:
  // "You're invited to {{1}}'s wedding! View your invitation: {{2}}"
  body: "You're invited to {{1}}'s wedding! View your invitation: {{2}}",
} as const;

export type TemplateMessage = {
  name: string;
  language: { code: string };
  components: {
    type: "body";
    parameters: { type: "text"; text: string }[];
  }[];
};

/** Maps our {couple}/{url} message model onto the template variables. */
export function buildInviteTemplate(params: {
  coupleNames: string;
  inviteUrl: string;
}): TemplateMessage {
  return {
    name: INVITE_TEMPLATE.name,
    language: { code: INVITE_TEMPLATE.language },
    components: [
      {
        type: "body",
        parameters: [
          // Meta rejects leading/trailing whitespace and newlines in params.
          { type: "text", text: params.coupleNames.trim().replace(/\s+/g, " ") },
          { type: "text", text: params.inviteUrl.trim() },
        ],
      },
    ],
  };
}

/** Preview text shown in the send modal for template-constrained sends. */
export function inviteTemplatePreview(coupleNames: string): string {
  return INVITE_TEMPLATE.body
    .replace("{{1}}", coupleNames)
    .replace("{{2}}", "<your unique invite link>");
}
