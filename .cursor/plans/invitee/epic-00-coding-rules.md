# Epic 0: Coding Rules & Standards

**Tickets:** INV-001–004 · **Wave:** W1 · **Blocked by:** — (first epic)
**Shared context:** [00-overview.md](00-overview.md)

Codify architecture conventions as persistent Cursor rules before any product code.

> Note: `.cursor/rules/*.mdc` files already exist on the `cursor-rules` branch (invitee-architecture, invitee-mvc-layers, ponytail, plan-review-loop). INV-001/002 may reduce to verifying content + merging onto the working branch.

**Test gate:** docs/rules tickets — gate is artifact committed + reviewed (no unit/e2e tests). See Testing Protocol in overview.

---

## INV-001: Create invitee-architecture.mdc
**Blocked by:** —
**Files:** `.cursor/rules/invitee-architecture.mdc`

Always-apply rule: MVC flow, folder map, forbidden imports, + reference `.cursor/rules/ponytail.mdc` (climb the ladder before coding).

**Acceptance criteria:**
- `alwaysApply: true` in frontmatter
- Documents View → Action → Controller → Model/Service flow
- Lists all forbidden cross-layer imports

Key content:

```markdown
# Invitee Architecture

Dependency direction (never reverse):
  View → Server Action → Controller → Repository / Service → Prisma / SDK

- Views (`app/`, `components/views/`): UI only
- Actions (`lib/actions/`): auth + delegate to controller
- Controllers (`lib/controllers/`): business logic, orchestration
- Models (`lib/models/repositories/`): data access only
- Services (`lib/services/`): all 3rd-party SDK access

Forbidden:
- import @wedding-card-planner/db outside lib/models/repositories/
- import resend/twilio/better-auth outside lib/services/
- business logic in components or page.tsx
- Prisma or SDK calls in server actions
```

---

## INV-002: Create invitee-mvc-layers.mdc
**Blocked by:** INV-001
**Files:** `.cursor/rules/invitee-mvc-layers.mdc`

Single glob-scoped rule covering controllers, models, services, views, and server actions (ponytail: one file instead of five).

**Acceptance criteria:**
- Correct `globs` for `apps/web/lib/**`, `apps/web/app/**`, `apps/web/components/**`
- SDK quarantine + no Prisma in views enforced
- Under 50 lines

---

## INV-003: Update AGENTS.md
**Blocked by:** INV-001
**Files:** `AGENTS.md`

Extend agent rules with architecture summary, folder structure, feature checklist, link to `.cursor/rules/`.

**Acceptance criteria:**
- Documents MVC layers and `npm run dev/build/lint` (+ `test`, `test:e2e` from INV-065)
- Includes "when adding a feature" checklist: repository → controller → action → view
- References Cursor rules directory

> Note: `AGENTS.md` on `main-app-in-next` already covers most of this — verify + add test commands.

---

## INV-004: Create docs/TICKETS.md
**Blocked by:** INV-003
**Files:** `docs/TICKETS.md`

Ticket tracker mirroring all INV-* tickets with status, blocked-by, design ref, acceptance summary. Agent protocol included.

**Acceptance criteria:**
- Lists all tickets with status column
- No duplicate `CODING_STANDARDS.md` (ponytail)
