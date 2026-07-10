# Channel linking wireframes (INV-053)

Reference: `designs/stitch_digital_wedding_invitation_suite/invitee_review_before_sending/code.html`

## Settings → Channels (`/w/[slug]/settings/channels`)

1. **Empty state** — three cards: WhatsApp, SMS, Email. Each shows "Not linked" badge.
2. **Link flow** — click channel → modal with value input (phone/email) → "Send code" → OTP input (6 digits) → verified badge.
3. **Linked state** — card shows verified value + "Unlink" (destructive, confirm modal).

## Copy

- Headline: "How guests will hear from you"
- Sub: "Link the channels you'll use to send invitations. We never message guests without your approval."

## ponytail

Markdown wireframe only — implement with antd `Card`, `Modal`, `Input.OTP` matching sender UI in review_before_sending design.
