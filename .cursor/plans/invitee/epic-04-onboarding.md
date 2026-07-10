# Epic 4: Onboarding

**Tickets:** INV-023–026 · **Wave:** W3 · **Blocked by:** Epic 3
**Shared context:** [00-overview.md](00-overview.md)
**Design reference:** `designs/.../invitee_create_your_wedding/` — couple form + live invite preview card

**Epic e2e journey spec:** `e2e/onboarding.spec.ts` — signup → 3-step wizard → `/w/{slug}/dashboard` with default events + circles present.

3-step wizard at `/onboarding`: **Couple** (partner names, wedding date) → **Events** (pre-populated Indian wedding defaults: Haldi, Mehendi/Sangeet, Wedding, Reception — reuse toggle UX from `WorkflowSection.tsx`) → **Theme** (default invitation palette).

---

## INV-023: Wedding repository, DTOs, validators
**Blocked by:** INV-006
**Files:** `lib/models/repositories/wedding.repository.ts`, `lib/validators/wedding.schema.ts`

`create`, `findBySlug`, `listForUser`. Zod schema for onboarding input.

**Acceptance criteria:**
- Returns `WeddingDTO`, never raw Prisma types
- Slug generation included

**Tests:** unit — schema accept/reject per field; integration — CRUD round-trip, slug uniqueness, `listForUser` scoping.

---

## INV-024: WeddingController.create
**Blocked by:** INV-023, INV-013, INV-014
**Files:** `lib/controllers/wedding.controller.ts`, `lib/actions/wedding.ts`

Create wedding with default events (Haldi, Mehendi/Sangeet, Wedding, Reception) and guest circles (Family, Friends, Office). Log activity.

**Acceptance criteria:**
- Validates input, checks auth
- Creates Wedding + Events + GuestCircles in transaction
- Returns `{ slug }` for redirect

**Tests:** unit (mocked repos) — happy path creates all three aggregates + activity, invalid input throws validation error, unauthenticated throws.

---

## INV-025: Onboarding wizard views
**Blocked by:** INV-016, INV-018
**Files:** `app/(app)/onboarding/page.tsx`, `components/views/onboarding/*.tsx`
**Design reference:** `invitee_create_your_wedding/`

**Acceptance criteria:**
- Step indicator and back/next navigation
- Client-side form state only; submission via server action

**Tests:** component — step navigation, field state preserved across steps; e2e covered by journey spec.

---

## INV-026: Onboarding server actions and redirect
**Blocked by:** INV-024, INV-025
**Files:** `lib/actions/wedding.ts`, onboarding page wiring

Wire wizard submit to `WeddingController.create()`. Redirect to `/w/{slug}/dashboard`.

**Acceptance criteria:**
- End-to-end: signup → onboarding → dashboard URL
- Errors shown on wizard step

**Tests:** e2e — full journey spec passes; error path (e.g. missing partner name) shows inline on the step.

> Onboarding edge cases (duplicate name, defer events, co-planner CTA) are INV-063 in [epic-13-review-revisions.md](epic-13-review-revisions.md).
