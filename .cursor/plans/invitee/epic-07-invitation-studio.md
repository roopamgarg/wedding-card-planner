# Epic 7: Invitation Studio

**Tickets:** INV-032–036 · **Wave:** W5 · **Blocked by:** Epic 4
**Shared context:** [00-overview.md](00-overview.md)

**Epic e2e journey spec:** `e2e/studio.spec.ts` — pick template → editor opens → edit couple names → preview updates → save → reload → persisted.

---

## INV-032: Seed templates + template repository
**Blocked by:** INV-006
**Files:** `packages/db/prisma/seed.ts`, `invitation-template.repository.ts`

Seed Haldi, Sangeet, Wedding, and Reception themes with PNG preview URLs (`public/*_invite.png`, matching `src/components/TemplateGallery.tsx`).

**Acceptance criteria:**
- `prisma db seed` populates templates
- `configJson` constrains editable theme tokens

**Tests:** integration — seed idempotent, repository `list()` returns all four; unit — configJson constraint schema.

---

## INV-033: Studio template gallery page
**Blocked by:** INV-032, INV-017
**Files:** `app/(app)/w/[slug]/studio/page.tsx`, `components/views/studio/TemplateGallery.tsx`
**Design reference:** `invitee_choose_invitation_design_regenerated/`

Gallery reusing existing TemplateGallery layout. Select template per event.

**Acceptance criteria:**
- Templates loaded from DB
- Select creates draft Invitation record

**Tests:** component — gallery renders templates from props, select fires action; e2e — selecting a template lands in the editor (journey spec).

---

## INV-034: Invitation repository, controller, schema
**Blocked by:** INV-032
**Files:** `invitation.repository.ts`, `invitation.controller.ts`, `invitation.schema.ts`

Save/load `contentJson`, update status (draft/published).

**Acceptance criteria:**
- Content validated against template `configJson` constraints

**Tests:** unit — content outside configJson constraints rejected; integration — save/load round-trip, scoping.

---

## INV-035: Card renderer
**Blocked by:** INV-034
**Files:** `components/views/studio/renderers/*.tsx`

One generic `InviteCard` renderer driven by `contentJson` + template `configJson` (ponytail — per-slug overrides only when templates diverge).

**Acceptance criteria:**
- Renders couple names, event details, venue, date
- Design integrity preserved per template

**Tests:** component — renders each seeded template's config with sample content; missing optional fields don't crash.

---

## INV-036: Personalization editor
**Blocked by:** INV-035, INV-033
**Files:** `app/(app)/w/[slug]/studio/[invitationId]/page.tsx`, `components/views/studio/Editor.tsx`
**Design reference:** `invitee_customize_invitation/` — split pane preview + form

Split pane: live preview + content form. Auto-save drafts.

**Acceptance criteria:**
- Edits reflect in preview in real time
- Save calls `InvitationController.update()`

**Tests:** component — typing updates preview, auto-save debounced call; e2e — journey spec (edit → save → reload → persisted).
