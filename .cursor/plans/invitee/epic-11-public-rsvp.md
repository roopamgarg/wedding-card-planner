# Epic 11: Public Pages & RSVP

**Tickets:** INV-046–048 · **Wave:** W8 · **Blocked by:** Epic 10; INV-056 wireframes must be committed first
**Shared context:** [00-overview.md](00-overview.md)

**Epic e2e journey spec:** `e2e/public.spec.ts` — open `/i/{token}` (no auth) → delivery flips to `opened` → RSVP per event → thank-you → admin dashboard reflects headcount. Completes the **golden path**.

---

## INV-046: Public invite page
**Blocked by:** INV-035, INV-043, INV-056
**Files:** `app/(public)/i/[token]/page.tsx`, `components/views/public/InviteView.tsx`
**Design reference:** **No design yet** — wireframe from INV-056; extend `invitee_customize_invitation/` mobile preview

Mobile-first invite render. Log `openedAt` on load. RSVP CTA.

**Acceptance criteria:**
- Invalid token shows 404
- Uses card renderer with invitation contentJson
- No auth required

**Tests:** unit — token lookup + openedAt update idempotent; e2e — valid token renders card, invalid token 404s, open flips delivery status.

---

## INV-047: Public RSVP page
**Blocked by:** INV-046, INV-056
**Files:** `app/(public)/rsvp/[token]/page.tsx`, `components/views/public/RsvpForm.tsx`
**Design reference:** **No design yet** — wireframe from INV-056; extend `invitee_responses_dashboard/` guest form

Accept/decline per event, headcount, dietary preferences.

**Acceptance criteria:**
- Writes Rsvp records via `RsvpController.submit()`
- Thank-you state after submit
- Idempotent, rate-limited POST (re-submitting updates, not duplicates)

**Tests:** unit — submit validation, idempotency, only events the guest has access to; component — per-event accept/decline; e2e — journey spec.

---

## INV-048: RSVP admin dashboard
**Blocked by:** INV-047
**Files:** `app/(app)/w/[slug]/rsvp/page.tsx`, `rsvp.repository.ts`, `rsvp.controller.ts`
**Design reference:** `invitee_responses_dashboard/`

Aggregate headcount per event, dietary breakdown, per-guest status filters.

**Acceptance criteria:**
- Stats cards per event
- Filterable guest RSVP table

**Tests:** unit — aggregation math (headcount, dietary counts) with fixture data; component — filters; e2e — journey spec asserts admin sees the guest's RSVP.
