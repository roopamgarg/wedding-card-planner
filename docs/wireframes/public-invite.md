# Public Invite `/i/[token]` — Wireframe (INV-056, gate for INV-046)

Mobile-first. Extends the `invitee_customize_invitation` card preview. No auth.

```
┌──────────────────────────┐
│      (template bg)       │
│  YOU ARE INVITED TO THE  │
│      WEDDING OF          │
│        Priya             │
│          &               │
│        Rahul             │
│   12 December 2026       │
│   The Grand Heritage     │
│   "personal message"     │
│                          │
│  [ RSVP now → ]          │
│  [ Add to calendar ]     │  ← .ics download (stretch, can stub)
└──────────────────────────┘
```

- Renders via the shared `InviteCard` with the invitation's contentJson + template config.
- Opening logs `openedAt` once (idempotent) → delivery status flips to `opened`.
- **Invalid/expired token** → branded 404: "This invitation link isn't valid — check with the couple."
- Slow network: server-rendered, no client fetch; images lazy.
- A11y: WCAG AA contrast on template colors, single h1, RSVP link is a real link.

## States
| State | Behavior |
|-------|----------|
| Valid token | Card + RSVP CTA (`/rsvp/[token]`) |
| Unknown token | 404 page, no data leak |
| Repeat open | No duplicate activity/log |
