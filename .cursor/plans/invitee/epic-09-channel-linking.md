# Epic 9: Channel Linking

**Tickets:** INV-040–042 (+ INV-053 wireframe gate from Epic 13) · **Wave:** W6 · **Blocked by:** Epic 8; INV-053 wireframes must be committed first
**Shared context:** [00-overview.md](00-overview.md)
**Design reference:** **No design yet** — follow `heritage_modernity/DESIGN.md` + sender UI in `invitee_review_before_sending/`; wireframes from INV-053.

Before sending any invite, the user links **at least one** sender channel (per-user, stored in `LinkedChannel`):

| Channel | What user links | Verification |
|---------|-----------------|--------------|
| WhatsApp | Mobile number (E.164) | OTP (or manual confirm for MVP) |
| SMS | Mobile number | OTP |
| Email | Email address | Magic link or OTP via EmailService |

UX rules: settings page shows three link cards with connect/disconnect status · Share hub gated when zero verified channels · unlinking the last channel disables Send.

**Epic e2e journey spec:** `e2e/channels.spec.ts` — visit share with no channels → gate redirects to settings → link email (fake provider) → verify OTP → share unlocked.

---

## INV-040: Channel repository, controller, settings UI
**Blocked by:** INV-039, INV-017, INV-053
**Files:** `channel.repository.ts`, `channel.controller.ts`, `app/(app)/w/[slug]/settings/channels/page.tsx`

**Acceptance criteria:**
- Shows verified/unverified status per channel
- `listVerified()` used by share hub gate

**Tests:** integration — repository CRUD + per-user scoping; unit — controller authz; component — three cards with status.

---

## INV-041: Channel OTP verification flow
**Blocked by:** INV-040
**Files:** `ChannelController.link()`, `ChannelController.verify()`, channel actions

Send OTP via channel controller (inline orchestration calling sms/email services), verify code, set `verified=true`. OTP stored hashed with TTL + attempt limit (`OtpChallenge`).

**Acceptance criteria:**
- Cannot send invites from unverified channel
- Unlinking last channel blocked with clear message
- Rate limit: lockout after N failed attempts; expired codes rejected

**Tests:** unit — verify happy path, wrong code increments attempts, lockout after N, expired code rejected, hash never stored in plaintext; e2e — journey spec link+verify.

---

## INV-042: Share hub empty state gate
**Blocked by:** INV-040, INV-017
**Files:** `app/(app)/w/[slug]/share/page.tsx`, `components/views/share/NoChannelsGate.tsx`

**Acceptance criteria:**
- Send button disabled without channels
- Link to `/w/[slug]/settings/channels`

**Tests:** component — gate renders when `verifiedChannels.length === 0`; e2e — journey spec covers gate → link → unlocked.
