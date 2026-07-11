# Invitee: Landing Page to Full Product App — Overview

Transform the static Invitee marketing site into a full-stack wedding management SaaS on Vercel with Postgres (Prisma), covering auth through RSVP/distribution — while preserving the landing page as the acquisition entry point.

**Ticket status SSOT:** frontmatter todos in [`../invitee_full_app_cfbdf566.plan.md`](../invitee_full_app_cfbdf566.plan.md) + `docs/TICKETS.md` (created in INV-004). Epic detail lives in the per-epic files below.

## Epic Index

| Epic | File | Tickets | Wave |
|------|------|---------|------|
| 0 — Coding Rules & Standards | [epic-00-coding-rules.md](epic-00-coding-rules.md) | INV-001–004 | W1 |
| 14 — Platform Cutover & Test Infra | [epic-14-platform-test-infra.md](epic-14-platform-test-infra.md) | INV-064–065 | W1 |
| 1 — Foundation & Infrastructure | [epic-01-foundation.md](epic-01-foundation.md) | INV-005–014 | W1–W2 |
| 2 — Design System & App Shell | [epic-02-design-system-app-shell.md](epic-02-design-system-app-shell.md) | INV-015–018 | W2 |
| 3 — Landing Bridge & Auth UI | [epic-03-landing-auth-ui.md](epic-03-landing-auth-ui.md) | INV-019–022 | W3 |
| 4 — Onboarding | [epic-04-onboarding.md](epic-04-onboarding.md) | INV-023–026 | W3 |
| 5 — Events | [epic-05-events.md](epic-05-events.md) | INV-027–028 | W4 |
| 6 — Guests & Access Matrix | [epic-06-guests-access-matrix.md](epic-06-guests-access-matrix.md) | INV-029–031 | W4 |
| 7 — Invitation Studio | [epic-07-invitation-studio.md](epic-07-invitation-studio.md) | INV-032–036 | W5 |
| 8 — Service Layer | [epic-08-service-layer.md](epic-08-service-layer.md) | INV-037, 039 | W6 |
| 9 — Channel Linking | [epic-09-channel-linking.md](epic-09-channel-linking.md) | INV-040–042 | W6 |
| 10 — Distribution | [epic-10-distribution.md](epic-10-distribution.md) | INV-043–045 | W7 |
| 11 — Public Pages & RSVP | [epic-11-public-rsvp.md](epic-11-public-rsvp.md) | INV-046–048 | W8 |
| 12 — Command Center | [epic-12-command-center.md](epic-12-command-center.md) | INV-049–050 | W9 |
| 13 — Review Revisions (UX/arch) | [epic-13-review-revisions.md](epic-13-review-revisions.md) | INV-051–063 | W3–W9 |
| 15 — WhatsApp Cloud API | [epic-15-whatsapp-cloud-api.md](epic-15-whatsapp-cloud-api.md) | INV-068–071 | W11 |

## Current State

The repo is a **static marketing site only**, a flat Vite + React SPA at the repo root (`src/App.tsx`, `vite.config.ts`) — the Next.js `apps/web` monorepo layout this plan targets does not exist yet and is created in INV-064 (Wave 1). One route `/`, GitHub Pages deploy, no auth/API/DB. Product UX exists only as mock data inside `src/components/WorkflowSection.tsx` and `src/components/Hero.tsx`.

## Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 15 App Router (migrated from Vite in INV-064) |
| Database | **Postgres** via Prisma ORM (Neon or Vercel Postgres) |
| Auth | **Better Auth** with Prisma adapter (email/password MVP; Google OAuth deferred) |
| Email | Resend (invite delivery; user's linked verified email as reply-to) |
| SMS | `sms:` deep links (MVP); Twilio deferred post-MVP |
| WhatsApp | `wa.me` deep links from user's linked number (Business API deferred) |
| Deploy | **Vercel** (app + server actions/API routes) |
| UI | **Ant Design (antd)** + `@ant-design/nextjs-registry` for SSR |
| Styling | Tailwind v4 for marketing pages; antd `ConfigProvider` theme for product app |
| Testing | **Vitest** (+ RTL) unit, **Playwright** e2e — see Testing Protocol |

## Target Architecture

```mermaid
flowchart TB
  subgraph public [Public]
    Landing["/  Landing"]
    Login["/login  /signup"]
    PublicInvite["/i/token  Public invite"]
    PublicRSVP["/rsvp/token  Guest RSVP"]
  end

  subgraph app [Authenticated App]
    Onboard["/onboarding  Wedding setup"]
    Dashboard["/w/slug/dashboard"]
    Events["/w/slug/events"]
    Guests["/w/slug/guests"]
    Studio["/w/slug/studio"]
    Share["/w/slug/share"]
    Channels["/w/slug/settings/channels"]
    RSVP["/w/slug/rsvp"]
  end

  Landing -->|"Get Started"| Login
  Login --> Onboard
  Onboard --> Dashboard
  Dashboard --> Events
  Dashboard --> Guests
  Dashboard --> Studio
  Studio --> Share
  Share -->|"no channels linked"| Channels
  Channels --> Share
  Share --> PublicInvite
  PublicInvite --> PublicRSVP
  PublicRSVP --> RSVP
```

**Monorepo layout** (MVC-aligned):

```
apps/web/
  app/                         # Routes only — thin entry points
  components/
    views/                     # Feature presentational components (antd)
    app/                       # App shell (Sidebar, Topbar)
    providers/                 # AntdRegistry, ThemeProvider
  lib/
    controllers/               # Business logic orchestration
    models/repositories/       # Data access (only Prisma consumers)
    services/                  # External integrations (Resend, deep links)
    validators/                # Zod schemas
    actions/                   # Thin server-action wrappers → controllers
  e2e/                         # Playwright specs
packages/db/                   # Prisma schema, migrations, client export
```

## MVC Rules (enforced — see `.cursor/rules/`)

Dependency direction (never reverse): **View → Server Action → Controller → Repository / Service → Prisma / SDK**

| Rule | Detail |
|------|--------|
| No Prisma in `app/` or `components/` | Data access only via repositories |
| No business logic in views | Decisions live in controllers |
| No React in controllers/models | Pure TypeScript |
| No direct 3rd-party imports | Resend, Better Auth, etc. only inside `lib/services/` |
| Pages stay thin | `page.tsx` under ~30 lines; compose view components |
| Errors bubble as typed results | `{ success, data }` or `DomainError` caught by actions |
| Service layer | One file per vendor; SDK import only in that file; domain-shaped API; vendor errors → typed `ServiceError`; env vars read only in the service; no DB in services |
| Server actions | One-liner delegates: `requireSession()` → controller call |

## Design References

All designs live under `designs/stitch_digital_wedding_invitation_suite/` at the repo root — all 16 screen folders plus `heritage_modernity/DESIGN.md` are present and verified. Each folder contains `screen.png` + `code.html`. **Agents must open the matching design before building any UI ticket.** Existing marketing components referenced as UX patterns live in `src/components/` until INV-064 moves them to `apps/web/components/`.

| Route / Screen | Design folder | Ticket(s) |
|----------------|---------------|-----------|
| `/login`, `/signup` | `invitee_login_editorial_split_variant/` | INV-021, INV-022 |
| `/onboarding` | `invitee_create_your_wedding/` | INV-025, INV-026 |
| dashboard (empty / active) | `invitee_wedding_dashboard_empty/`, `invitee_wedding_dashboard_active_state/` | INV-050 |
| events (empty / add-edit) | `invitee_events_empty_state/`, `invitee_add_event/` | INV-028 |
| guests (populated / empty) | `invitee_organize_guests/`, `invitee_guests_empty_state/` | INV-029, INV-030 |
| access matrix | `invitee_event_access_matrix/` | INV-031 |
| studio gallery | `invitee_choose_invitation_design_regenerated/` | INV-033 |
| studio editor | `invitee_customize_invitation/` | INV-036 |
| share (audience / personalize / review) | `invitee_choose_invitation_audience/`, `invitee_personalize_sharing_message/`, `invitee_review_before_sending/` | INV-044 |
| delivery progress | `invitee_delivery_progress/` | INV-045 |
| RSVP admin | `invitee_responses_dashboard/` | INV-048 |
| `/` marketing landing | existing `src/components/` | INV-019, INV-020 |
| channels settings | **No design yet** — follow DESIGN.md + `invitee_review_before_sending` sender UI | INV-040, INV-041 |
| `/i/[token]` | **No design yet** — extend `invitee_customize_invitation` mobile preview | INV-046 |
| `/rsvp/[token]` | **No design yet** — extend `invitee_responses_dashboard` guest form | INV-047 |

**Token mapping:** `heritage_modernity/DESIGN.md` → `lib/theme/antd-theme.ts` (`colorPrimary` #800020 burgundy, `colorBgContainer` #fbf9f5 cream, gold #C9A227/#cca730 accent, Playfair Display + Inter, `borderRadiusLG: 24`). Current Vite tokens (`#5B112B`, `#FCF9F3`, Cormorant Garamond, Poppins) are replaced in INV-015.

## Testing Protocol (per ticket — hard gate)

**Every code ticket ships with unit tests and e2e coverage. The full test suite must be green before the ticket is marked `completed` and before the next ticket starts. No exceptions, no "fix tests later."**

Stack (set up in INV-065, before any product code):

| Kind | Tool | Location | Command |
|------|------|----------|---------|
| Unit / component | **Vitest** (+ React Testing Library, jsdom) | `*.test.ts(x)` colocated | `npm run test` |
| Repository integration | Vitest against disposable test Postgres (Docker) | `packages/db` + repo specs | `npm run test` |
| E2e | **Playwright** | `apps/web/e2e/*.spec.ts` | `npm run test:e2e` |

Unit test requirements by MVC layer:

| Layer | What to test | What to mock |
|-------|-------------|--------------|
| Validators | Accept valid input; reject each invalid field | Nothing |
| Repositories | CRUD round-trips, `weddingId` tenant isolation, unique constraints | Nothing — test Postgres |
| Controllers | Happy path, authz rejection, validation failure, activity logged, domain errors | Repositories + services |
| Services | DTO → vendor payload mapping, vendor error → `ServiceError`, link builders | The SDK |
| Views | Renders from props, interactions fire callbacks, empty/loading/error states | Server actions |

E2e requirements:
- Every **UI ticket** gets a Playwright spec driving its acceptance criteria through the real page.
- **Backend-only tickets** are covered by unit tests plus the epic's journey spec once the consuming UI lands.
- **Cumulative journey specs** grow per epic (each epic file names its spec). The Wave 4+ golden path (signup → share → guest RSVP) stays green from then on.
- E2e runs against a real dev server with seeded test DB; external SDKs stubbed at the service layer via env flag (e.g. `EMAIL_PROVIDER=fake`).

Gate mechanics:
1. Tests are part of the ticket — every acceptance criterion maps to ≥1 test.
2. Before marking `completed`: `npm run lint && npm run test && npm run test:e2e` all pass, **zero regressions**.
3. A failure caused by an already-`completed` ticket reopens that ticket; fix, re-run the full suite, resume.
4. Docs/wireframe tickets (INV-004, 053, 056, 062) gate on artifact committed + reviewed instead.

## Status Protocol

Statuses: `pending` → `in_progress` → `completed` (or `cancelled`). Update both the plan frontmatter todos and `docs/TICKETS.md`.

Validation checklist before `completed`:
- All acceptance criteria met; **unit tests for every criterion passing**; **e2e spec (UI) or journey spec updated and passing**; **full suite green — no regressions**
- MVC + service layer rules followed; `npm run lint` passes; no Prisma/SDK imports outside designated layers
- Blocked-by tickets already `completed`
- UI tickets: renders in `npm run dev` and matches the design reference
- **Ponytail:** shortest diff meeting acceptance criteria; mark shortcuts with `// ponytail:`

Rules for agents:
- Work in dependency order; **do not start the next ticket until the current ticket's tests pass and the full suite is green**
- One ticket `in_progress` per agent; split oversized tickets into new tickets in both trackers

## Waves (canonical schedule — one PR per wave)

| Wave | Tickets | Ships |
|------|---------|-------|
| W1 | INV-001–004, 064–065, 005–008 | Rules, Next.js cutover, test infra, DB schema+migration, Vercel, env |
| W2 | INV-011–018, 055 | Auth, theme, shell, continuity |
| W3 | INV-019–026, 052 | Landing bridge, auth UI, onboarding, AsyncBoundary |
| W4 | INV-027–031, 057, 060 | Events, guests, matrix, paste import |
| W5 | INV-032–036 | Studio |
| W6 | INV-037, 039, 053, 040–041, 054 | Email, channels, handoff |
| W7 | INV-056, 043–045, 051, 044 | Wireframes, delivery FSM, share |
| W8 | INV-046–048, 058, 061, 062 | Public pages, a11y, recovery, smoke |
| W9 | INV-049–050, 059, 063 | Dashboard, wayfinding, onboarding edges |

*INV-009/010 cancelled (no empty scaffolds / no standalone interfaces). INV-038 (Twilio) deferred post-MVP.*

## Epic Dependency Graph

```mermaid
flowchart TD
  E0[Epic0 Rules] --> E14[Epic14 Next.js + test infra]
  E14 --> E1[Epic1 Foundation]
  E1 --> E2[Epic2 Design]
  E1 --> E3[Epic3 Auth UI]
  E2 --> E3
  E3 --> E4[Epic4 Onboarding]
  E4 --> E5[Epic5 Events]
  E4 --> E6[Epic6 Guests]
  E5 --> E6
  E4 --> E7[Epic7 Studio]
  E1 --> E8[Epic8 Services]
  E8 --> E9[Epic9 Channels]
  E7 --> E10[Epic10 Distribution]
  E9 --> E10
  E6 --> E10
  E10 --> E11[Epic11 RSVP]
  E4 --> E12[Epic12 Dashboard]
  E11 --> E12
  E10 --> E12
```

## Out of Scope (defer post-MVP)

Twilio automated SMS · Google OAuth · CSV bulk import (paste-from-clipboard instead, INV-060) · per-template renderer overrides · PDF/PNG export · multi-user collaboration UI (schema supports `WeddingMember`) · payment/billing · printer partner B2B portal · WhatsApp Business API.

**Estimated effort:** 8–10 weeks for a single developer (per-ticket unit + e2e testing adds ~25%).
