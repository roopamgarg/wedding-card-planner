# Epic 13: Plan Review Revisions (UX + architecture hardening)

**Tickets:** INV-051–063 (038 cancelled) · **Waves:** W3–W9 (each ticket scheduled with its feature wave)
**Shared context:** [00-overview.md](00-overview.md)

Added by the plan-review loop (R1–R3b, both reviewers ≥90). Blocking gates: **INV-053 blocks INV-040/041** · **INV-056 blocks INV-046/047** · **INV-051 blocks INV-045** · **INV-062 P0 findings block W9**.

---

## INV-051: Delivery FSM + Resend webhook — *W7*
**Blocked by:** INV-043
**Files:** `delivery.controller.ts`, `app/api/webhooks/resend/route.ts`

Per-channel FSM: email `queued → sent → delivered → opened`; WA/SMS `link_ready → user_confirmed_sent → opened`.

**Acceptance criteria:** Resend signature verification; idempotent webhook upsert; dead-letter log on failure.

**Tests:** unit — FSM legal/illegal transitions, webhook idempotency (same event twice = one update), bad signature rejected; e2e — fake webhook POST flips board status.

---

## INV-052: Global async UI states — *W3*
**Blocked by:** INV-016
**Files:** `components/views/shared/AsyncBoundary.tsx`

One shared `AsyncBoundary` (antd Skeleton/Result): loading skeletons, error toasts with retry, empty-in-context. Applied in all W3+ UI tickets.

**Tests:** component — loading, error-with-retry (retry refires), empty; consuming screens assert boundary presence.

---

## INV-053: Channel linking UX wireframes + settings UI — *W6, gate for INV-040/041*
**Blocked by:** INV-016
**Files:** `docs/wireframes/channels.md`

Markdown wireframe (~1hr, citing `invitee_review_before_sending/`): link/verify/fail/retry flows, inline Share blocker. **Gate:** committed + reviewed before INV-040/041 start. *No test gate — artifact review.*

---

## INV-054: External send handoff return path — *W6/W7*
**Blocked by:** INV-039, INV-044
**Files:** `components/views/share/MarkSentButton.tsx`, delivery controller

After wa.me/sms deep link: "I sent it" confirmation → `user_confirmed_sent`, partial-send resume, status sync (~20 lines — avoids fake "delivered").

**Tests:** unit — mark-sent transition only from `link_ready`; component — button state; e2e — WA flow shows link + confirm → board updates.

---

## INV-055: Landing→app brand continuity — *W2*
**Blocked by:** INV-015, INV-016
**Files:** `(auth)/layout.tsx`, onboarding entry

Shared Playfair/Inter/burgundy on first authenticated screen; signup success copy → onboarding handoff.

**Tests:** e2e — auth pages load brand fonts/colors (computed style spot-check).

---

## INV-056: Public guest page wireframes — *W7, gate for INV-046/047*
**Blocked by:** INV-004
**Files:** `docs/wireframes/public-invite.md`, `docs/wireframes/public-rsvp.md`

Scope: mobile-first, expired/invalid token, +1, per-event RSVP, edit RSVP, offline/slow, wrong number, `.ics` download, confirmation. WCAG AA on public forms. **Gate:** committed before INV-046/047. *No test gate — artifact review.*

---

## INV-057: Mobile access matrix — *W4*
**Blocked by:** INV-031
**Files:** `AccessMatrix.tsx` responsive layout

Card/stack on mobile (CSS breakpoint, not new page), bulk "select all for event," undo last toggle.

**Tests:** component — mobile viewport renders stack, bulk select toggles all, undo reverts; e2e — mobile viewport matrix toggle persists.

---

## INV-058: Accessibility baseline — *W8*
**Blocked by:** INV-016
**Files:** checklist in `docs/TICKETS.md`

WCAG AA contrast on burgundy buttons, focus rings, OTP `aria-label`, matrix keyboard nav, `aria-live` on delivery progress.

**Tests:** e2e — axe-core scan on key pages (login, guests, share, public invite/RSVP) with zero serious violations; keyboard-nav spec for the matrix.

---

## INV-059: First-run wayfinding — *W9*
**Blocked by:** INV-017, INV-042
**Files:** `components/app/SetupProgress.tsx`

Highlight next step (Guests → Studio → Channels → Share) until first invite sent.

**Tests:** component — step highlighting per progress state, hidden after first send; e2e — new wedding shows wayfinding, disappears post-send.

---

## INV-060: Paste-from-clipboard guest entry — *W4*
**Blocked by:** INV-030
**Files:** `GuestTable.tsx` paste handler

Parse tab/comma-separated names+phones from clipboard (CSV substitute).

**Tests:** unit — parser (tabs, commas, mixed, malformed rows reported); component — paste → preview → confirm adds guests; e2e — paste flow persists.

---

## INV-061: Post-send recovery — *W8*
**Blocked by:** INV-044, INV-051
**Files:** `delivery.controller.ts`, `components/views/share/RecoveryActions.tsx`

Resend to one guest, edit personalization before resend, cancel pending delivery.

**Tests:** unit — cancel only from pending states, resend creates new token + invalidates old; e2e — resend one guest from the board.

---

## INV-062: Usability validation plan — *W8, P0 blocks W9*
**Blocked by:** INV-056, INV-053
**Files:** `docs/usability/smoke-test-plan.md`

3 couples (matrix + share completion), 3 guests (invite → RSVP on mobile). Manual, capped at 1 day. **Pass gate:** all 6 complete without blocker; any P0 blocks W9. *No automated test gate — artifact + findings review.*

---

## INV-063: Onboarding edge cases — *W9*
**Blocked by:** INV-025, INV-026
**Files:** onboarding views + `wedding.controller.ts`

Inline validation errors, duplicate wedding name handling, skip/defer events step, "invite co-planner" CTA (schema-ready, can stub).

**Tests:** unit — duplicate-name slug dedup, defer-events creates wedding without events; component — inline errors per step; e2e — duplicate name + skip-events paths.
