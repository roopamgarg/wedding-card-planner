# Epic 10: Distribution

**Tickets:** INV-043–045 (+ INV-051/054/061 from Epic 13) · **Wave:** W7 · **Blocked by:** Epic 6, Epic 7, Epic 9
**Shared context:** [00-overview.md](00-overview.md)

Send flow: select guests (filtered by event access) → choose medium (only linked + verified channels; 1 linked = pre-selected, 2+ = radio cards) → preview personalized message per channel → confirm → per-guest `Delivery` records with `senderChannelId` + unique `/i/{token}` links.

Per-channel mechanics:

| Medium | How it sends | Delivery FSM |
|--------|--------------|--------------|
| Email | Resend, branded template, reply-to = linked email | `queued → sent → delivered → opened` (webhook) |
| WhatsApp | `wa.me/{phone}?text={msg}` deep link, user completes send | `link_ready → user_confirmed_sent → opened` |
| SMS | `sms:{phone}?body={msg}` deep link | `link_ready → user_confirmed_sent → opened` |

**Epic e2e journey spec:** `e2e/share.spec.ts` — link channel → select guests → send (fake email provider) → status board shows sent; **golden path** (signup → share → guest RSVP) stays green from here on.

---

## INV-043: Delivery backend
**Blocked by:** INV-034, INV-030, INV-039, INV-040
**Files:** `delivery.repository.ts`, `delivery.controller.ts`, `lib/actions/delivery.ts`

Create Delivery records with crypto-random tokens. Route to Email/SMS/WhatsApp services. Filter guests by contact field.

**Acceptance criteria:**
- `sendInvites()` validates channel is linked + verified
- Skips guests missing required contact, returns skip count ("3 guests skipped — no phone number")

**Tests:** unit — unverified channel rejected, skip-count correct, token uniqueness, per-channel service routing (mocked services); integration — delivery rows scoped + token unique index.

---

## INV-044: SendInviteModal with channel picker
**Blocked by:** INV-042, INV-043
**Files:** `components/views/share/SendInviteModal.tsx`, `ChannelPicker.tsx`
**Design reference:** `invitee_choose_invitation_audience/`, `invitee_personalize_sharing_message/`, `invitee_review_before_sending/` — multi-step send flow

**Acceptance criteria:**
- Only shows linked verified channels
- WhatsApp opens wa.me; email sends via EmailService

**Tests:** component — single channel pre-selected, 2+ shows picker, preview reflects channel type; e2e — journey spec email send.

---

## INV-045: Delivery status board
**Blocked by:** INV-043, INV-044, INV-051
**Files:** `components/views/share/DeliveryBoard.tsx`
**Design reference:** `invitee_delivery_progress/`

Table: guest, channel, status, timestamp.

**Acceptance criteria:**
- Status updates on email webhook or `/i/[token]` open
- Filter by channel and status

**Tests:** component — status rendering per FSM state, filters; e2e — send → board shows `sent`; open public invite → board shows `opened`.

> Delivery FSM + Resend webhook = INV-051; "I sent it" return path = INV-054; post-send recovery = INV-061 — see [epic-13-review-revisions.md](epic-13-review-revisions.md), scheduled with this wave/W8.
