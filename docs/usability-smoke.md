# Usability smoke plan (INV-062)

Cap: **1 day** manual testing before W9 ship. No Cypress.

## Couples (3 scenarios)

1. Sign up → onboarding → dashboard empty state → add guest via paste → create invitation → send via email (or mark WhatsApp sent)
2. Skip optional onboarding events step → verify default events exist
3. Link channel → share flow → delivery board shows status

## Guests (3 scenarios)

1. Open `/i/[token]` on mobile — readable invite, RSVP CTA works
2. Submit RSVP accept — admin dashboard reflects response
3. Submit RSVP decline — status updates

## P0 blockers (must fix before W9)

- Cannot complete signup/login
- Cannot create wedding
- Cannot send or hand off invitation
- Public invite/RSVP broken on mobile

## Pass criteria

All 6 flows complete without P0. Log issues in GitHub; non-P0 can ship with follow-up tickets.
