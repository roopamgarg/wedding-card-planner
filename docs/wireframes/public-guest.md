# Public guest journey wireframes (INV-056)

References:
- `designs/.../invitee_customize_invitation/` — mobile invite preview
- `designs/.../invitee_responses_dashboard/` — RSVP form patterns

## `/i/[token]` — Public invite

1. Full-bleed cream background (`#fbf9f5`)
2. Centered `InviteCard` (couple names, event, venue, date)
3. Primary CTA: "RSVP" → `/rsvp/[guestToken]`
4. Footer: "Powered by Invitee" (small, muted)

## `/rsvp/[token]` — Guest RSVP

1. Greeting: "Hi {guestName}"
2. Status radio: Accept / Decline / Maybe
3. Optional message textarea
4. Submit → thank-you state with couple names

## Open tracking

- First view of `/i/[token]` sets delivery status `opened` (if delivery token).

## ponytail

Extend existing `InviteCard` + antd `Form` — no new design files.
