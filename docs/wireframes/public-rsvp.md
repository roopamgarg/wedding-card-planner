# Public RSVP `/rsvp/[token]` — Wireframe (INV-056, gate for INV-047)

Mobile-first. Extends the guest-facing shape of `invitee_responses_dashboard`. No auth.

```
┌──────────────────────────┐
│  Priya & Rahul           │
│  Will you join us?       │
│                          │
│  Haldi — 10 Dec          │
│   ( Joyfully accept )    │
│   ( Regretfully decline )│
│  Wedding — 12 Dec        │
│   ( Joyfully accept )    │
│   ( Regretfully decline )│
│                          │
│  Guests attending: [ 2 ] │  ← headcount incl. +1s
│  Dietary needs:          │
│  [ vegetarian… ]         │
│                          │
│  [ Send RSVP ]           │
└──────────────────────────┘
   ↓ after submit
┌──────────────────────────┐
│  ♥ Thank you!            │
│  Your RSVP is in.        │
│  [ Change my response ]  │  ← re-submission updates (idempotent)
└──────────────────────────┘
```

- Only the events this guest has access to (GuestEventAccess) are shown.
- Per-event accept/decline; one headcount + dietary field for the party.
- **Idempotent**: re-submitting updates the existing Rsvp rows, never duplicates; rate-limited POST.
- Edit RSVP: revisiting the link shows current answers with "Change my response".
- Wrong person/number: footer link "Not {guest name}? Contact the couple."
- Invalid token → same branded 404 as the invite page.
- A11y: radio groups labelled per event, aria-live on the thank-you state, WCAG AA.
