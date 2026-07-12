# Epic 6: Guests & Access Matrix

**Tickets:** INV-029–031 (+ INV-057/060 from Epic 13) · **Wave:** W4 · **Blocked by:** Epic 4, Epic 5
**Shared context:** [00-overview.md](00-overview.md)

**Epic e2e journey spec:** `e2e/guests.spec.ts` — add guest → assign circle → toggle matrix cell → reload → persisted.

---

## INV-029: Guest circles backend + UI
**Blocked by:** INV-024
**Files:** `guest-circle.repository.ts`, `guest.controller.ts` (circles), `components/views/guests/CircleManager.tsx`
**Design reference:** `invitee_organize_guests/` (circles panel)

Create, rename, delete circles.

**Acceptance criteria:**
- Default circles from onboarding editable
- Cannot delete circle with guests (show error)

**Tests:** unit — delete-with-guests throws domain error; integration — CRUD + scoping; component — error surfaced in UI.

---

## INV-030: Guest list backend + UI
**Blocked by:** INV-029
**Files:** `guest.repository.ts`, `guest.controller.ts`, `components/views/guests/GuestTable.tsx`
**Design reference:** `invitee_organize_guests/` (populated), `invitee_guests_empty_state/` (empty)

Guest CRUD, search, filter by circle.

**Acceptance criteria:**
- Table with name, circle, contact, status columns
- Paste-from-clipboard bulk add (INV-060); no CSV in MVP

**Tests:** unit — search/filter logic; integration — guest CRUD + scoping; component — empty state, table renders, search narrows; e2e — journey spec.

---

## INV-031: Access matrix UI + toggle action
**Blocked by:** INV-027, INV-030
**Files:** `components/views/guests/AccessMatrix.tsx`, `GuestController.toggleEventAccess()`
**Design reference:** `invitee_event_access_matrix/` — "Who is invited to what?" grid

Checkbox grid (guests × events). Persists `GuestEventAccess` on toggle. Port ChaosSection spreadsheet UX (`src/components/ChaosSection.tsx`).

**Acceptance criteria:**
- Optimistic UI with server action fallback
- Persists per toggle

**Tests:** unit — `toggleEventAccess` idempotency + authz; component — optimistic toggle + rollback on action failure; e2e — toggle → reload → persisted (journey spec).

> Mobile matrix layout + bulk select = INV-057; paste import = INV-060 — both in [epic-13-review-revisions.md](epic-13-review-revisions.md), scheduled with this wave.
