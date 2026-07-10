# Epic 5: Events

**Tickets:** INV-027–028 · **Wave:** W4 · **Blocked by:** Epic 4
**Shared context:** [00-overview.md](00-overview.md)

**Epic e2e journey spec:** `e2e/events.spec.ts` — add event → edit → toggle active → reorder → delete.

---

## INV-027: Event backend (repository, controller, actions)
**Blocked by:** INV-024
**Files:** `event.repository.ts`, `event.controller.ts`, `event.schema.ts`, `lib/actions/events.ts`

CRUD + reorder + toggle active. All methods require wedding access.

**Acceptance criteria:**
- `create`, `update`, `delete`, `reorder`, `toggleActive` implemented
- Activity logged on changes

**Tests:** unit — controller authz rejection, validation failure, happy paths, activity logged; integration — repository CRUD + `weddingId` scoping.

---

## INV-028: Events page UI
**Blocked by:** INV-027, INV-017
**Files:** `app/(app)/w/[slug]/events/page.tsx`, `components/views/events/*.tsx`
**Design reference:** `invitee_events_empty_state/` (empty), `invitee_add_event/` (add/edit modal)

Event list with add/edit modal, date/time/venue fields, active toggle. Reorder via up/down buttons (ponytail — no DnD lib).

**Acceptance criteria:**
- Matches WorkflowSection step 01 patterns
- Page is thin; data from controller via RSC

**Tests:** component — modal validation, toggle fires action, empty state renders; e2e — journey spec drives add/edit/toggle/reorder/delete through the page.
