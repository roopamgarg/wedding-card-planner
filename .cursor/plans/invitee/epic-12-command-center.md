# Epic 12: Command Center

**Tickets:** INV-049–050 · **Wave:** W9 · **Blocked by:** Epic 4, Epic 10, Epic 11
**Shared context:** [00-overview.md](00-overview.md)

**Epic e2e journey spec:** `e2e/dashboard.spec.ts` — dashboard shows countdown, live stats, activity feed entries from prior actions, todo check-off.

---

## INV-049: Todo backend + widgets
**Blocked by:** INV-024, INV-014
**Files:** `todo.repository.ts`, `todo.controller.ts`, `components/views/dashboard/TodoList.tsx`

CRUD todos with priority, due date, check-off.

**Acceptance criteria:**
- Checked todos visually distinct
- Sorted by priority then due date

**Tests:** unit — sort order (priority, then due date); integration — CRUD + scoping; component — check-off styling + callback.

---

## INV-050: Dashboard command center
**Blocked by:** INV-049, INV-045, INV-048, INV-017
**Files:** `app/(app)/w/[slug]/dashboard/page.tsx`, `components/views/dashboard/*.tsx`
**Design reference:** `invitee_wedding_dashboard_empty/` (first visit), `invitee_wedding_dashboard_active_state/` (active)

Countdown, stats (guests, confirmed, sent, opened), activity feed (from `ActivityRepository`), todo widget. Port Hero mockup visual language (`src/components/Hero.tsx`) into real data-driven widgets.

**Acceptance criteria:**
- Empty state with CTA on first visit; active state once data exists
- Activity feed from ActivityRepository
- Page under ~30 lines (thin RSC)

**Tests:** unit — countdown + stats derivation from fixtures; component — empty vs active state switch; e2e — journey spec.
