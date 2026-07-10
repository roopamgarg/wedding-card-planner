---
name: Invitee Full App
overview: Transform the static Invitee marketing site into a full-stack wedding management SaaS on Vercel with Postgres (Prisma), covering auth through RSVP/distribution — while preserving the landing page as the acquisition entry point.
todos:
  - id: inv-001
    content: "INV-001: Create invitee-architecture.mdc (always-apply Cursor rule)"
    status: pending
  - id: inv-002
    content: "INV-002: Create invitee-mvc-layers.mdc (glob-scoped MVC + service rules)"
    status: pending
  - id: inv-003
    content: "INV-003: Update AGENTS.md with architecture summary and feature checklist"
    status: pending
  - id: inv-004
    content: "INV-004: Create docs/TICKETS.md tracker (skip duplicate CODING_STANDARDS.md)"
    status: pending
  - id: inv-005
    content: "INV-005: Create packages/db workspace with Prisma client export"
    status: pending
  - id: inv-006
    content: "INV-006: Define Prisma schema (all domain models) + initial migration"
    status: pending
  - id: inv-007
    content: "INV-007: Remove static export; add Vercel config and retire GitHub Pages workflow"
    status: pending
  - id: inv-008
    content: "INV-008: Add .env.example and document required environment variables"
    status: pending
  - id: inv-009
    content: "INV-009: CANCELLED — no empty MVC scaffold; folders created with first file"
    status: cancelled
  - id: inv-010
    content: "INV-010: CANCELLED — service types live in service files (INV-037/039)"
    status: cancelled
  - id: inv-011
    content: "INV-011: Implement AuthService + Better Auth provider"
    status: pending
  - id: inv-012
    content: "INV-012: Wire Better Auth API route and auth middleware"
    status: pending
  - id: inv-013
    content: "INV-013: Add DomainError types, requireSession, requireWeddingAccess helpers"
    status: pending
  - id: inv-014
    content: "INV-014: Implement activity.repository and shared controller patterns"
    status: pending
  - id: inv-015
    content: "INV-015: Update brand design tokens (colors, Playfair, Inter, gold accent)"
    status: pending
  - id: inv-016
    content: "INV-016: Install Ant Design, configure Invitee theme, and set up App Router registry"
    status: pending
  - id: inv-017
    content: "INV-017: Build app shell (Sidebar, Topbar) and w/[slug] layout"
    status: pending
  - id: inv-018
    content: "INV-018: Create route groups (marketing, auth, app, public)"
    status: pending
  - id: inv-019
    content: "INV-019: Update Navbar CTAs (Get Started, Log in)"
    status: pending
  - id: inv-020
    content: "INV-020: Update Hero CTAs and move landing to (marketing) group"
    status: pending
  - id: inv-021
    content: "INV-021: Build login page (view + AuthService via server action)"
    status: pending
  - id: inv-022
    content: "INV-022: Extend AuthForm for signup mode (same layout as login)"
    status: pending
  - id: inv-023
    content: "INV-023: Wedding repository, DTOs, and Zod validators"
    status: pending
  - id: inv-024
    content: "INV-024: WeddingController.create with default events and guest circles"
    status: pending
  - id: inv-025
    content: "INV-025: Onboarding 3-step wizard views (couple, events, theme)"
    status: pending
  - id: inv-026
    content: "INV-026: Onboarding server actions and post-create redirect"
    status: pending
  - id: inv-027
    content: "INV-027: Event repository, controller, validators, and server actions"
    status: pending
  - id: inv-028
    content: "INV-028: Events page UI (CRUD, active toggle, sort via buttons)"
    status: pending
  - id: inv-029
    content: "INV-029: Guest circle repository, controller, and management UI"
    status: pending
  - id: inv-030
    content: "INV-030: Guest repository, controller, list UI (search, filter; CSV deferred)"
    status: pending
  - id: inv-031
    content: "INV-031: Guest×event access matrix UI and toggleEventAccess action"
    status: pending
  - id: inv-032
    content: "INV-032: Seed invitation templates and template.repository"
    status: pending
  - id: inv-033
    content: "INV-033: Studio template gallery page"
    status: pending
  - id: inv-034
    content: "INV-034: Invitation repository, controller, and contentJson schema"
    status: pending
  - id: inv-035
    content: "INV-035: Generic InviteCard renderer (contentJson + template configJson)"
    status: pending
  - id: inv-036
    content: "INV-036: Personalization editor (split pane preview + form)"
    status: pending
  - id: inv-037
    content: "INV-037: EmailService + Resend provider"
    status: pending
  - id: inv-038
    content: "INV-038: DEFERRED post-MVP — Twilio SMS (MVP uses sms:/wa.me deep links)"
    status: cancelled
  - id: inv-039
    content: "INV-039: WhatsApp deep-link service + sms link builder (no Twilio)"
    status: pending
  - id: inv-040
    content: "INV-040: Channel repository, controller, and settings page UI"
    status: pending
  - id: inv-041
    content: "INV-041: Channel OTP verification flow (link + verify)"
    status: pending
  - id: inv-042
    content: "INV-042: Share hub empty state gate (no channels linked)"
    status: pending
  - id: inv-043
    content: "INV-043: Delivery repository, controller, and sendInvites logic"
    status: pending
  - id: inv-044
    content: "INV-044: SendInviteModal with channel picker and message preview"
    status: pending
  - id: inv-045
    content: "INV-045: Delivery status board (sent, delivered, opened)"
    status: pending
  - id: inv-046
    content: "INV-046: Public invite page /i/[token] with open tracking"
    status: pending
  - id: inv-047
    content: "INV-047: Public RSVP page /rsvp/[token]"
    status: pending
  - id: inv-048
    content: "INV-048: RSVP repository, controller, and admin RSVP dashboard"
    status: pending
  - id: inv-049
    content: "INV-049: Todo repository, controller, and dashboard CRUD widgets"
    status: pending
  - id: inv-050
    content: "INV-050: Dashboard command center (countdown, stats, activity feed)"
    status: pending
  - id: inv-051
    content: "INV-051: DeliveryJob FSM + Resend webhook + WA/SMS user-confirmed-sent states"
    status: pending
  - id: inv-052
    content: "INV-052: Global async UI states (loading skeletons, errors, retry) for all data screens"
    status: pending
  - id: inv-053
    content: "INV-053: Channel linking UX wireframes + settings UI (no design yet)"
    status: pending
  - id: inv-054
    content: "INV-054: External send handoff return path (wa.me/sms → mark sent → delivery sync)"
    status: pending
  - id: inv-055
    content: "INV-055: Landing→app brand continuity on first authenticated screen"
    status: pending
  - id: inv-056
    content: "INV-056: Public invite + RSVP wireframes (extend customize_invitation / responses_dashboard)"
    status: pending
  - id: inv-057
    content: "INV-057: Mobile access matrix layout + bulk select helpers"
    status: pending
  - id: inv-058
    content: "INV-058: A11y baseline (contrast, focus, OTP labels, matrix keyboard nav)"
    status: pending
  - id: inv-059
    content: "INV-059: First-run wayfinding (progressive nav until first send)"
    status: pending
  - id: inv-060
    content: "INV-060: Paste-from-clipboard guest entry (CSV import substitute)"
    status: pending
  - id: inv-061
    content: "INV-061: Post-send recovery (resend one, edit message, cancel pending delivery)"
    status: pending
  - id: inv-062
    content: "INV-062: Usability validation plan (3 couples + 3 guests; P0 blocks W9)"
    status: pending
  - id: inv-063
    content: "INV-063: Onboarding edge cases (validation, duplicate name, defer events, co-planner CTA)"
    status: pending
  - id: inv-064
    content: "INV-064: Migrate Vite SPA to Next.js 15 apps/web monorepo layout"
    status: pending
  - id: inv-065
    content: "INV-065: Test infrastructure — Vitest unit + Playwright e2e + per-ticket test gate"
    status: pending
isProject: false
---

# Invitee: Landing Page to Full Product App

## Current State

The repo is a **static marketing site only**, now a flat Vite + React SPA at the repo root ([`src/App.tsx`](src/App.tsx), [`vite.config.ts`](vite.config.ts)) — the Next.js `apps/web` monorepo layout this plan targets does not exist yet and must be (re)created in Wave 1. One route `/`, GitHub Pages deploy, no auth/API/DB. Product UX exists only as mock data inside [`src/components/WorkflowSection.tsx`](src/components/WorkflowSection.tsx) and [`src/components/Hero.tsx`](src/components/Hero.tsx).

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

**Stack**

| Layer | Choice |
|-------|--------|
| Framework | Next.js 15 App Router (remove static export) |
| Database | **Postgres** via Prisma ORM (Neon or Vercel Postgres) |
| Auth | **Better Auth** with Prisma adapter (email/password MVP; Google OAuth deferred) |
| Email | Resend (invite delivery; sends from user's linked verified email as reply-to) |
| SMS | `sms:` deep links (MVP); Twilio deferred post-MVP |
| WhatsApp | `wa.me` deep links from user's linked number (Business API deferred) |
| Deploy | **Vercel** (app + server actions/API routes) |
| UI | **Ant Design (antd)** + `@ant-design/nextjs-registry` for SSR |
| Styling | Tailwind v4 for marketing pages; antd `ConfigProvider` theme for product app |

**Design system source of truth:** [`designs/stitch_digital_wedding_invitation_suite/heritage_modernity/DESIGN.md`](designs/stitch_digital_wedding_invitation_suite/heritage_modernity/DESIGN.md) — full Heritage & Modernity tokens (colors, typography, spacing, elevation, components). Each product screen has a matching reference in `designs/stitch_digital_wedding_invitation_suite/` with `screen.png` + `code.html`.

---

## Design References (per screen)

All designs live under [`designs/stitch_digital_wedding_invitation_suite/`](designs/stitch_digital_wedding_invitation_suite/) at the repo root — all 16 screen folders plus `heritage_modernity/DESIGN.md` are present and verified on this branch. Each folder contains `screen.png` (visual reference) and `code.html` (layout/HTML reference). **Agents must open the matching design before building any UI ticket.** Existing marketing components referenced as UX patterns live in [`src/components/`](src/components/) until the Next.js migration moves them to `apps/web/components/`.

| Route / Screen | Design folder | Ticket(s) | Notes |
|----------------|---------------|-----------|-------|
| `/login` (and `/signup`) | [`invitee_login_editorial_split_variant/`](designs/stitch_digital_wedding_invitation_suite/invitee_login_editorial_split_variant/) | INV-021, INV-022 | Editorial split-screen; reuse for signup with copy change |
| `/onboarding` — create wedding | [`invitee_create_your_wedding/`](designs/stitch_digital_wedding_invitation_suite/invitee_create_your_wedding/) | INV-025, INV-026 | Couple names + live invite preview card |
| `/w/[slug]/dashboard` — empty | [`invitee_wedding_dashboard_empty/`](designs/stitch_digital_wedding_invitation_suite/invitee_wedding_dashboard_empty/) | INV-050 | First-visit CTA state |
| `/w/[slug]/dashboard` — active | [`invitee_wedding_dashboard_active_state/`](designs/stitch_digital_wedding_invitation_suite/invitee_wedding_dashboard_active_state/) | INV-050 | Countdown, stats, activity feed, todos |
| `/w/[slug]/events` — empty | [`invitee_events_empty_state/`](designs/stitch_digital_wedding_invitation_suite/invitee_events_empty_state/) | INV-028 | "Add your wedding celebrations" |
| `/w/[slug]/events` — add/edit modal | [`invitee_add_event/`](designs/stitch_digital_wedding_invitation_suite/invitee_add_event/) | INV-028 | Add New Event form |
| `/w/[slug]/guests` — populated | [`invitee_organize_guests/`](designs/stitch_digital_wedding_invitation_suite/invitee_organize_guests/) | INV-029, INV-030 | Guest circles + list |
| `/w/[slug]/guests` — empty | [`invitee_guests_empty_state/`](designs/stitch_digital_wedding_invitation_suite/invitee_guests_empty_state/) | INV-030 | Empty guest list |
| `/w/[slug]/guests` — access matrix | [`invitee_event_access_matrix/`](designs/stitch_digital_wedding_invitation_suite/invitee_event_access_matrix/) | INV-031 | "Who is invited to what?" |
| `/w/[slug]/studio` — gallery | [`invitee_choose_invitation_design_regenerated/`](designs/stitch_digital_wedding_invitation_suite/invitee_choose_invitation_design_regenerated/) | INV-033 | Choose Invitation Design |
| `/w/[slug]/studio/[id]` — editor | [`invitee_customize_invitation/`](designs/stitch_digital_wedding_invitation_suite/invitee_customize_invitation/) | INV-036 | Preview + customization form |
| `/w/[slug]/share` — pick audience | [`invitee_choose_invitation_audience/`](designs/stitch_digital_wedding_invitation_suite/invitee_choose_invitation_audience/) | INV-044 | Recipient circle picker |
| `/w/[slug]/share` — personalize | [`invitee_personalize_sharing_message/`](designs/stitch_digital_wedding_invitation_suite/invitee_personalize_sharing_message/) | INV-044 | Message editor |
| `/w/[slug]/share` — review | [`invitee_review_before_sending/`](designs/stitch_digital_wedding_invitation_suite/invitee_review_before_sending/) | INV-044 | Final review before send |
| `/w/[slug]/share` — delivery | [`invitee_delivery_progress/`](designs/stitch_digital_wedding_invitation_suite/invitee_delivery_progress/) | INV-045 | Sending progress + status |
| `/w/[slug]/rsvp` — admin | [`invitee_responses_dashboard/`](designs/stitch_digital_wedding_invitation_suite/invitee_responses_dashboard/) | INV-048 | Responses dashboard |
| `/` — marketing landing | *(existing [`src/components/`](src/components/))* | INV-019, INV-020 | Already in repo |
| `/w/[slug]/settings/channels` | **No design yet** | INV-040, INV-041 | Follow DESIGN.md; reference `invitee_review_before_sending` sender UI |
| `/i/[token]` — public invite | **No design yet** | INV-046 | Extend `invitee_customize_invitation` mobile preview |
| `/rsvp/[token]` — public RSVP | **No design yet** | INV-047 | Extend `invitee_responses_dashboard` guest form |

**Design token mapping:** Use [`heritage_modernity/DESIGN.md`](designs/stitch_digital_wedding_invitation_suite/heritage_modernity/DESIGN.md) → `lib/theme/antd-theme.ts` (`primary-container` #800020, `background` #fbf9f5, `tertiary-container` #cca730 gold, Playfair + Inter, `borderRadiusLG: 24`).

**UI rule:** Read `screen.png` + `code.html` + DESIGN.md before any view ticket. Implement with antd matching layout, hierarchy, copy, and states.

---

**Monorepo layout** (MVC-aligned):

```
apps/web/
  app/                         # Routes only — thin entry points
  components/                  # View layer (presentation)
    views/                     # Feature-specific presentational components (use antd)
    app/                       # App shell (Sidebar, Topbar)
    providers/                 # AntdRegistry, ThemeProvider (ConfigProvider)
  lib/
    controllers/               # Controller layer (business logic orchestration)
    models/                    # Model layer (repositories + domain types)
    services/                  # External integrations (Resend, deep links)
    validators/                # Zod schemas for input validation
    actions/                   # Thin server-action wrappers → controllers
packages/db/                   # Prisma schema, migrations, generated client
```

---

## MVC Architecture (coding convention)

All product code follows strict **Model–View–Controller** separation. Views never touch the database; controllers never render UI.

```mermaid
flowchart LR
  subgraph view [View]
    Page["app/.../page.tsx"]
    Components["components/views/*"]
  end

  subgraph controller [Controller]
    Actions["lib/actions/*"]
    Controllers["lib/controllers/*"]
  end

  subgraph services [Service Layer]
    EmailSvc["EmailService"]
    SmsSvc["SmsService"]
    WhatsAppSvc["WhatsAppService"]
    AuthSvc["AuthService"]
    OtpSvc["channel.controller OTP"]
  end

  subgraph model [Model]
    Repos["lib/models/*Repository"]
    Prisma["packages/db Prisma"]
  end

  Page --> Components
  Components -->|"server action call"| Actions
  Actions --> Controllers
  Controllers --> Repos
  Controllers --> EmailSvc
  Controllers --> SmsSvc
  Controllers --> WhatsAppSvc
  Controllers --> AuthSvc
  Repos --> Prisma
  EmailSvc --> ThirdParty["3rd-party SDKs"]
  SmsSvc --> ThirdParty
  AuthSvc --> ThirdParty
  Controllers -->|"DTO / result"| Page
```

### Model (`lib/models/` + `packages/db/`)

**Responsibility:** Data access, persistence, domain types. No HTTP, no UI, no auth checks.

- `packages/db/prisma/schema.prisma` — schema + migrations
- `lib/models/repositories/` — one repository per aggregate (Zod `infer` + Prisma types; no duplicate DTO files)
  - `wedding.repository.ts` — `create()`, `findBySlug()`, `listForUser()`
  - `event.repository.ts`, `guest.repository.ts`, `invitation.repository.ts`
  - `channel.repository.ts`, `delivery.repository.ts`, `rsvp.repository.ts`
- Repositories are the **only** layer that imports `@wedding-card-planner/db` (Prisma client)
- Return plain objects (Zod-validated shapes or Prisma picks), not vendor/SDK types to views

### Controller (`lib/controllers/`)

**Responsibility:** Business logic, authorization, validation orchestration, coordinating models + services.

- One controller per domain area:
  - `wedding.controller.ts`, `event.controller.ts`, `guest.controller.ts`
  - `invitation.controller.ts`, `channel.controller.ts`, `delivery.controller.ts`, `rsvp.controller.ts`
- Each method: validate input (Zod) → check auth (`requireWeddingAccess`) → call repository/service → log activity → return DTO or throw domain error
- Example flow: `DeliveryController.sendInvites()` checks linked channels exist, filters guests by contact field, creates deliveries, delegates to `EmailService` / `SmsService` / `WhatsAppService`
- Controllers **never** import React or reference `components/`

### View (`app/` + `components/`)

**Responsibility:** Rendering UI, user interaction, local UI state only.

- `app/**/page.tsx` — thin: fetch data via controller (in RSC) or pass props to view components; no Prisma imports
- `components/views/{feature}/` — presentational components per feature, built with **antd** components (`Table`, `Form`, `Modal`, `Card`, `Tabs`, etc.)
- `components/providers/AntdProvider.tsx` — wraps app routes with `@ant-design/nextjs-registry` + `ConfigProvider` theme tokens
- Marketing components (`Hero.tsx`, `WorkflowSection.tsx`) stay Tailwind-only in `components/` root — no antd on landing page

### Server Actions (`lib/actions/`) — thin controller entry points

Server actions are **one-liner delegates** to controllers, not business logic containers:

```typescript
// lib/actions/guests.ts
"use server";
export async function toggleGuestEventAccess(input: ToggleAccessInput) {
  const session = await requireSession();
  return GuestController.toggleEventAccess(session.userId, input);
}
```

### Validation (`lib/validators/`)

Zod schemas shared between controllers and (optionally) client-side form validation:

- `wedding.schema.ts`, `guest.schema.ts`, `delivery.schema.ts`, `channel.schema.ts`

### Service layer (`lib/services/`) — mandatory 3rd-party boundary

**Hard rule: never import a third-party SDK outside `lib/services/`.** Controllers, repositories, actions, views, and API routes must not call Resend, Twilio, Better Auth, or any external API directly. All external communication goes through a typed service abstraction.

```mermaid
flowchart TB
  Controller["Controller"]
  subgraph serviceLayer [lib/services]
  Interface["interfaces/*.interface.ts"]
  Impl["providers/*.provider.ts"]
  Factory["index.ts exports singleton"]
  end
  SDK["3rd-party SDK"]

  Controller --> Factory
  Factory --> Interface
  Impl --> Interface
  Impl --> SDK
```

**Structure per integration (ponytail: one file per vendor, SDK at bottom):**

```
lib/services/
  email.service.ts          # sendInvite(), sendVerification() — Resend import only here
  sms.service.ts            # buildSmsLink() for MVP — no Twilio until post-MVP
  whatsapp.service.ts       # buildInviteLink() — wa.me URL builder
  auth.service.ts           # Better Auth import only here
  index.ts                  # barrel export for controllers
```

Optional `interfaces/` only when a second provider is added (e.g. SendGrid). Until then, skip interface files.

**Service responsibilities:**

| Service | Wraps | Domain methods (examples) |
|---------|-------|---------------------------|
| `EmailService` | Resend | `sendInvite()`, `sendVerification()`, `sendMagicLink()` |
| `SmsService` | deep links (MVP) | `buildSmsLink()` — `sms:` URI builder |
| `WhatsAppService` | wa.me (MVP) | `buildInviteLink()` |
| OTP | inline in `channel.controller` | `sendCode()` / `verifyCode()` via SmsService + EmailService |
| `AuthService` | Better Auth | `getSession()`, `signIn()`, `signUp()`, `signOut()` |

**Service layer rules:**

| Rule | Detail |
|------|--------|
| SDK imports quarantined | `import { Resend } from 'resend'` only in `providers/resend.email.provider.ts` |
| Interface-first | Each service exposes a TypeScript interface; providers are swappable (e.g. mock provider for tests) |
| Domain-shaped API | Services accept/return app DTOs, not vendor payload shapes (`SendInviteEmailParams`, not Resend's raw `CreateEmailOptions`) |
| No DB in services | Services handle external I/O only; persistence stays in repositories (controller coordinates both) |
| Controllers call services | Never views, actions, or repositories |
| Error normalization | Services catch vendor errors and throw typed `ServiceError` (e.g. `EmailDeliveryError`) for controllers to handle |
| Env vars read in providers | API keys (`RESEND_API_KEY`, `TWILIO_*`) accessed only inside provider constructors |

**Example — controller never touches Resend:**

```typescript
// lib/controllers/delivery.controller.ts
const result = await emailService.sendInvite({
  to: guest.email,
  replyTo: linkedChannel.value,
  inviteUrl: `${baseUrl}/i/${token}`,
  coupleNames: wedding.partnerNames,
});
```

```typescript
// lib/services/providers/resend.email.provider.ts  ← ONLY place Resend is imported
import { Resend } from "resend";
export class ResendEmailProvider implements IEmailService { ... }
```

### MVC rules (enforced during implementation)

| Rule | Detail |
|------|--------|
| No Prisma in `app/` or `components/` | Data access only via repositories |
| No business logic in views | Views receive props/callbacks; decisions live in controllers |
| No React in controllers/models | Pure TypeScript |
| One direction of dependency | View → Action → Controller → Model / Service |
| No direct 3rd-party imports | Resend, Twilio, Better Auth, etc. only inside `lib/services/providers/` |
| Services are interface-backed | Controllers depend on `IEmailService`, not `Resend` |
| Pages stay thin | `page.tsx` under ~30 lines; compose view components |
| Errors bubble as typed results | Controllers return `{ success, data }` or throw `DomainError` caught by actions |

---

## Phase 0: Repo Coding Rules (first step in foundation)

Codify all architecture conventions as **persistent Cursor rules** so every agent session and contributor follows them automatically. Created as part of foundation, before any product code.

### Cursor rules (`.cursor/rules/`)

Split into **two** focused `.mdc` files (ponytail):

| File | Scope | `alwaysApply` / `globs` |
|------|-------|-------------------------|
| [`invitee-architecture.mdc`](.cursor/rules/invitee-architecture.mdc) | MVC overview, dependency flow, folder map | `alwaysApply: true` |
| [`invitee-mvc-layers.mdc`](.cursor/rules/invitee-mvc-layers.mdc) | Controllers, models, services, views, actions | `globs: apps/web/lib/**,apps/web/app/**,apps/web/components/**` |

### `invitee-architecture.mdc` (always-apply) — key content

```markdown
# Invitee Architecture

Dependency direction (never reverse):
  View → Server Action → Controller → Repository / Service → Prisma / SDK

- Views (`app/`, `components/views/`): UI only
- Actions (`lib/actions/`): auth + delegate to controller
- Controllers (`lib/controllers/`): business logic, orchestration
- Models (`lib/models/repositories/`): data access only
- Services (`lib/services/`): all 3rd-party SDK access via interfaces + providers

Forbidden:
- import @wedding-card-planner/db outside lib/models/repositories/
- import resend/twilio/better-auth outside lib/services/providers/
- business logic in components or page.tsx
- Prisma or SDK calls in server actions
```

### Update [`AGENTS.md`](AGENTS.md)

Extend existing agent rules with:
- Architecture summary + link to `.cursor/rules/`
- Updated scripts (Vercel deploy, no longer static-only)
- Folder structure reference
- "When adding a feature" checklist: repository → controller → action → view

### Human-readable reference

[`docs/TICKETS.md`](docs/TICKETS.md) only — no separate `CODING_STANDARDS.md` (ponytail: avoid duplicating Cursor rules + AGENTS.md).

---

## Phase 1: Foundation & Infrastructure

### 1.1 Remove static-export constraints

- Remove `output: "export"` from [`apps/web/next.config.ts`](apps/web/next.config.ts)
- Replace GitHub Pages workflow with Vercel deploy (keep GH Pages workflow disabled or remove)
- Add `.env.example` with `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `RESEND_API_KEY`

### 1.2 Database package

Create [`packages/db/prisma/schema.prisma`](packages/db/prisma/schema.prisma) with core entities:

```prisma
// Canonical schema (INV-006 SSOT) — all tenant tables scoped by weddingId
enum DeliveryStatus { queued sent delivered opened link_ready user_confirmed_sent failed }
enum ChannelType { WHATSAPP SMS EMAIL }

model Wedding { id slug partner1 partner2 date themeId ownerId @@index([slug]) }
model OtpChallenge { id userId channelType hashedCode expiresAt attempts @@index([userId]) }
model Delivery {
  id invitationId guestId token channel senderChannelId
  status DeliveryStatus sentAt openedAt
  @@unique([token]) @@index([weddingId])
}
// + User, Session, WeddingMember, Event, GuestCircle, Guest, GuestEventAccess,
//   InvitationTemplate, Invitation, LinkedChannel, Rsvp, Todo, Activity
```

Seed script: pre-load invitation templates (Haldi, Sangeet, Wedding, Reception themes) matching existing PNGs in [`public/`](public/) (`haldi_invite.png`, `sangeet_invite.png`, `wedding_invite.png`, `reception_invite.png`) and the entries in [`src/components/TemplateGallery.tsx`](src/components/TemplateGallery.tsx).

### 1.3 Auth

- Install Better Auth with Prisma adapter pointing at `packages/db`
- **Wrap all auth calls in `auth.service.ts`** — only file importing `better-auth`
- Routes: `/login`, `/signup` — immersive split-screen layout with wedding photography (reuse brand palette)
- Middleware: protect `/w/*`, `/onboarding`; redirect unauthenticated users to `/login?redirect=...` (uses `AuthService`)
- Post-signup: redirect to `/onboarding` if user has no weddings

### 1.4 Design system alignment

Update the global CSS tokens and font loading per brief — currently in [`src/index.css`](src/index.css) and [`index.html`](index.html); after the Next.js migration these become `apps/web/app/globals.css` and `apps/web/app/layout.tsx`:

| Token | Current | Target |
|-------|---------|--------|
| Primary | `#5B112B` | `#800020` (Deep Burgundy) |
| Surface | `#FCF9F3` | `#fbf9f5` (Cream) |
| Serif | Cormorant Garamond | **Playfair Display** |
| Sans | Poppins | **Inter** or Public Sans |
| Accent | — | Gold (`#C9A227`) for CTAs/badges |

Extract Invitee brand into antd theme tokens via `ConfigProvider` in product app layout:

| antd token | Value |
|------------|-------|
| `colorPrimary` | `#800020` (Deep Burgundy) |
| `colorBgContainer` | `#fbf9f5` (Cream) |
| `colorWarning` | `#C9A227` (Gold accent) |
| `fontFamily` | Inter, sans-serif |
| `borderRadius` | 12 (card-based "Tactile Digital" feel) |

Product UI uses antd components (`Button`, `Card`, `Input`, `Badge`, `Tabs`, `Modal`, `Table`, `Form`, `Steps`, `Empty`). Marketing landing page keeps existing Tailwind components unchanged.

---

## Phase 2: Landing → App Bridge

### 2.1 Update marketing CTAs

In [`src/components/Navbar.tsx`](src/components/Navbar.tsx) and [`src/components/Hero.tsx`](src/components/Hero.tsx):

- Replace Calendly-only CTAs with **"Get Started"** → `/signup` (keep "Get a quote" as secondary or footer link)
- Add **"Log in"** link in navbar for returning users
- Hero secondary CTA: "See how it works" stays as anchor scroll

### 2.2 Route group split

```
apps/web/app/
  (marketing)/page.tsx          # existing landing (unchanged sections)
  (marketing)/layout.tsx        # Navbar + Footer
  (auth)/login/page.tsx
  (auth)/signup/page.tsx
  (app)/onboarding/page.tsx
  (app)/w/[slug]/layout.tsx     # App shell: sidebar + topbar
  (app)/w/[slug]/dashboard/page.tsx
  ...
  (public)/i/[token]/page.tsx   # Guest-facing invite
  (public)/rsvp/[token]/page.tsx
```

App shell sidebar nav mirrors WorkflowSection steps: Dashboard, Events, Guests, Studio, Share, RSVP.

---

## Phase 3: Onboarding & Wedding Setup (Workflow A)

**`/onboarding`** — 3-step wizard:

1. **Couple**: partner names, wedding date
2. **Events**: pre-populated Indian wedding defaults (Haldi, Mehendi/Sangeet, Wedding, Reception) — reuse toggle UX from [`WorkflowSection.tsx`](src/components/WorkflowSection.tsx)
3. **Theme**: pick default invitation palette

Server action creates wedding via `WeddingController.create()` → repository persists `Wedding` + default `Event` rows + default `GuestCircle` rows → redirects to `/w/{slug}/dashboard`.

---

## Phase 4: Guest & Event Architecture (Workflow B)

### Events (`/w/[slug]/events`)

- CRUD events with date, time, venue, active toggle
- Drag-to-reorder sort order
- Port interactive UI patterns from WorkflowSection step 01

### Guests (`/w/[slug]/guests`)

- Guest table with search, filter by circle, paste-from-clipboard import (INV-060; CSV deferred)
- Guest circles management (create/rename/delete)
- **Access matrix**: checkbox grid (guests × events) — port ChaosSection spreadsheet concept from [`src/components/ChaosSection.tsx`](src/components/ChaosSection.tsx) into a real editable matrix component
- Persist `GuestEventAccess` via `GuestController.toggleEventAccess()` on every matrix toggle

---

## Phase 5: Invitation Studio (Workflow C)

### Template gallery (`/w/[slug]/studio`)

- Grid of seeded templates with preview cards (reuse [`TemplateGallery.tsx`](src/components/TemplateGallery.tsx) layout)
- Filter by style; select template per event or one master design

### Personalization editor (`/w/[slug]/studio/[invitationId]`)

- Split pane: live card preview (left) + content form (right)
- Editable fields: couple names, event details, venue, date/time, custom message
- Theme tokens (primary color, background) constrained to template `configJson` so design integrity is preserved
- Save drafts to `Invitation.contentJson`

Card renderer: React component per template slug that reads `contentJson` + theme tokens and renders the invitation (initially HTML/CSS; export to PNG later via `@vercel/og` or html-to-image).

---

## Phase 6: Sender Channel Linking & Distribution (Workflow D)

### Sender channel linking (`/w/[slug]/settings/channels`)

Before a user can send any invite, they must link **at least one** sender channel. Channels are per-user (the couple's accounts), stored in `LinkedChannel`:

| Channel | What user links | Verification |
|---------|-----------------|--------------|
| **WhatsApp** | Mobile number (E.164) | OTP via channel controller → SmsService, or manual confirm for MVP |
| **Direct message (SMS)** | Mobile number | OTP via channel controller → SmsService |
| **Email** | Email address | Magic link or OTP via channel controller → EmailService |

**UX rules:**
- Settings page shows three link cards with connect/disconnect status
- Share hub is **gated**: if zero verified channels → show empty state with CTA to link channels (redirect to settings)
- Onboarding step 4 (optional) or first-visit prompt: "Connect how you'll send invites"
- Unlinking the last remaining channel disables the Send button until another is linked

### Share hub (`/w/[slug]/share`)

**Send flow with channel selection:**

1. Select guests (filtered by event access)
2. Click **Send invites** → opens send modal
3. **Choose medium** (only shows linked + verified channels):
   - If 1 channel linked → pre-selected, user confirms
   - If 2+ linked → radio/card picker: WhatsApp / Direct message / Email
4. Preview personalized message per channel (WhatsApp/SMS = short text + link; Email = full branded template)
5. Confirm → create per-guest `Delivery` records with `senderChannelId` + unique `/i/{token}` links

**Per-channel delivery mechanics:**

| Medium | How it sends | Guest requirement |
|--------|--------------|-----------------|
| **WhatsApp** | Opens `wa.me/{guestPhone}?text={message}` (user completes send in WhatsApp app); marks Delivery as `sent` on confirm | Guest must have phone |
| **Direct message (SMS)** | `sms:{guestPhone}?body={message}` deep link; user confirms sent | Guest must have phone |
| **Email** | Resend API with branded template; `reply-to` = user's linked email | Guest must have email |

All delivery goes through `DeliveryController` → `EmailService` / `SmsService` / `WhatsAppService` — never called from views or actions directly.

- Batch send: filter out guests missing the required contact field for chosen medium (show warning: "3 guests skipped — no phone number")
- Delivery status board per INV-051 FSM (email via Resend webhook; WA/SMS via user-confirmed-sent + open tracking)

### RSVP dashboard (`/w/[slug]/rsvp`)

- Aggregate headcount per event, dietary breakdown
- Per-guest RSVP status with filters

### Public guest pages

- **`/i/[token]`**: Beautiful invite view (mobile-first); logs `openedAt`; CTA to RSVP
- **`/rsvp/[token]`**: Accept/decline per event, headcount, dietary preferences → writes `Rsvp` rows

---

## Phase 7: Command Center (Workflow E)

**`/w/[slug]/dashboard`** — the "Active State" hub:

- Countdown to wedding date
- Priority todos (seating, menus, etc.) — CRUD with check-off
- Live activity feed from `Activity` table (invite sent, RSVP received, guest added)
- Quick stats: total guests, confirmed headcount, invites sent/opened
- Port visual language from Hero dashboard mockup in [`src/components/Hero.tsx`](src/components/Hero.tsx) into real data-driven widgets

---

## Phase 8: Data Layer & MVC Wiring

- **Server Actions** (`lib/actions/`) — thin wrappers that authenticate and delegate to controllers
- **Controllers** (`lib/controllers/`) — all business logic, auth checks, activity logging
- **Services** (`lib/services/`) — sole gateway to all 3rd-party SDKs; interface + provider pattern; controllers never import vendor packages
- **React Server Components** for list/dashboard pages: page calls controller, passes DTOs to view components
- Client components only for interactive UI (matrix, studio editor, modals) — call actions, never repositories
- Authorization: `requireWeddingAccess(slug, userId, minRole)` in every controller method
- Activity logging: controllers emit `Activity` records via `activity.repository.ts`

```mermaid
sequenceDiagram
  participant User
  participant NextApp
  participant Postgres
  participant Channel as WhatsApp_SMS_Email
  participant Guest

  User->>NextApp: Link sender channel (verify OTP)
  NextApp->>Postgres: Upsert LinkedChannel verified=true
  User->>NextApp: Select guests + choose medium
  NextApp->>Postgres: Check linked channels exist
  alt No channels linked
    NextApp->>User: Redirect to channel settings
  else Channel chosen
    NextApp->>Postgres: Create Delivery with token + senderChannelId
    NextApp->>Channel: Send via chosen medium
    Channel->>Guest: Invite with /i/token link
  end
  Guest->>NextApp: Open /i/token
  NextApp->>Postgres: Update openedAt + Activity
  Guest->>NextApp: Submit RSVP
  NextApp->>Postgres: Upsert Rsvp + Activity
```

---

## Key Files to Create/Modify

| MVC Layer | Files |
|-----------|-------|
| **Model** | `packages/db/prisma/schema.prisma`, `packages/db/src/index.ts`, `lib/models/repositories/*.ts`, `lib/models/types/*.ts` |
| **Controller** | `lib/controllers/wedding.controller.ts`, `event.controller.ts`, `guest.controller.ts`, `invitation.controller.ts`, `channel.controller.ts`, `delivery.controller.ts`, `rsvp.controller.ts` |
| **View** | `components/views/{feature}/*`, `components/providers/AntdProvider.tsx`, `app/(app)/w/[slug]/**/page.tsx` |
| **Actions** | `lib/actions/wedding.ts`, `events.ts`, `guests.ts`, `invitations.ts`, `channels.ts`, `delivery.ts`, `rsvp.ts` |
| **Services** | `lib/services/*.ts`, `app/api/webhooks/resend/route.ts` |
| **Validators** | `lib/validators/*.schema.ts` |
| **Auth** | `lib/auth.ts`, `app/api/auth/[...all]/route.ts`, `middleware.ts` |
| **App shell** | `app/(app)/w/[slug]/layout.tsx`, `components/app/Sidebar.tsx` |
| **Marketing** | `Navbar.tsx`, `Hero.tsx` CTA updates |
| **Coding rules** | `.cursor/rules/*.mdc`, `AGENTS.md`, `docs/TICKETS.md` |
| **Deploy** | `vercel.json`, update `README.md`, retire GH Pages workflow |

---

## Out of Scope for Initial Build (defer)

- Vows & Velum alternate hero variants (marketing experiments — landing already exists)
- Printer partner B2B portal
- Real WhatsApp Business API (MVP uses wa.me deep links from linked number; automated WhatsApp delivery deferred)
- Automated SMS without Twilio (MVP can fall back to `sms:` deep links on mobile)
- PDF/print export pipeline
- Multi-user collaboration invites (schema supports `WeddingMember`; UI can follow)
- Payment/billing
- Twilio automated SMS, Google OAuth, CSV bulk import (post-MVP)

---

---

## Ponytail Review (lazy senior dev lens)

Applied [`.cursor/rules/ponytail.mdc`](.cursor/rules/ponytail.mdc) to trim over-engineering while keeping **explicitly requested** constraints: MVC, service-layer SDK quarantine, full product brief, antd, design references.

### Keep (not lazy to cut)

| Request | Why keep |
|---------|----------|
| MVC separation | User-mandated; prevents spaghetti in a 50-ticket build |
| Service layer SDK quarantine | User-mandated; one import site per vendor is the whole point |
| Better Auth + Postgres | Rolling auth is not lazy, it's reckless |
| antd | User chose; replaces hand-rolling tables/forms/modals |
| Design references in `designs/` | Already exists — reuse, don't redesign |
| Zod at trust boundaries | Validation at controller input is non-negotiable |
| `requireWeddingAccess` | Security at one guard beats per-route patches |

### Simplify (ponytail adjustments)

| Original plan | Ponytail revision | Rationale |
|---------------|-------------------|-----------|
| `interfaces/` + `providers/` + factory per service | **One file per service** (`lib/services/email.ts`) — SDK import only at bottom of that file | Interface/provider split is abstraction nobody asked for yet; quarantine rule still holds |
| 6 Cursor rule files | **2 files**: `invitee-architecture.mdc` (always) + `invitee-mvc-layers.mdc` (globs) | Same enforcement, fewer files |
| `docs/CODING_STANDARDS.md` | **Drop** — `AGENTS.md` + Cursor rules suffice | Duplication |
| INV-009 empty MVC scaffold | **Drop** — create `lib/controllers/foo.ts` when first feature lands | No empty folders |
| INV-010 standalone interface ticket | **Merge** into INV-037–039 service tickets | Types live next to the service |
| Separate `lib/models/types/*.dto.ts` per entity | **Use Zod `infer` + Prisma types**; map to plain objects only at controller return if needed | Don't duplicate the schema |
| Google OAuth in auth | **Defer** — email/password only for MVP | YAGNI |
| Twilio SMS provider (INV-038) | **Defer** — MVP uses `sms:` / `wa.me` deep links only; log OTP to console in dev | No Twilio account needed to ship |
| `OtpService` as separate service | **Inline** in `channel.controller.ts` calling `sms.service` / `email.service` | One orchestrator, not three layers |
| INV-021 + INV-022 separate pages | **One `AuthForm` component** with `mode: login \| signup` | Same design reference, half the UI code |
| Drag-to-reorder events | **Up/down buttons** or `sortOrder` number input | Designs don't require DnD lib |
| CSV guest import in MVP | **Defer** to post-INV-030 — manual add + circles first | Design shows organize, not import |
| One renderer per template slug (INV-035) | **One generic `InviteCard` renderer** driven by `contentJson` + template `configJson` | Add per-slug overrides only when templates diverge |
| `packages/db` workspace | **Keep** — single `import @wedding-card-planner/db` gate is worth one package | Cheaper than grep-enforcing Prisma imports across `apps/web` |
| 50 separate PRs | **Implement in 8 waves** (batch tickets per wave, one PR per wave) | Tickets track atoms; PRs track shippable chunks |

### Defer to post-MVP (ponytail: `ponytail:` backlog)

- Twilio automated SMS
- Google OAuth
- CSV bulk guest import
- Per-template card renderer overrides (MVP: generic InviteCard)
- PDF/PNG export
- `docs/CODING_STANDARDS.md`

### Ponytail implementation rules (add to agent protocol)

Apply [`.cursor/rules/ponytail.mdc`](.cursor/rules/ponytail.mdc) on every ticket:

1. **Climb the ladder** — does `designs/` + existing code already solve this?
2. Prefer **deletion** over addition (static export, Calendly-only path)
3. **`// ponytail:` comments** on shortcuts naming ceiling + upgrade path
4. ~~One runnable check per controller, no test framework~~ **Superseded** — every ticket ships unit + e2e tests per the **Testing Protocol** section below
5. **Shortest MVC diff** — repo file when second query on same table; not before
6. **Wireframes = markdown notes** referencing existing `designs/*/code.html`, not new Figma (INV-053, INV-056)
7. **One `AsyncBoundary` component** reused everywhere (INV-052), not per-screen boilerplate
8. **Playwright** for all e2e — no Cypress; per-ticket specs per the Testing Protocol (shared auth/wedding fixtures allowed, no heavyweight fixture library)

### Ponytail Round 2 (after plan-review loop)

Plan-review added INV-051–063 (+10 tickets). Ponytail verdict on each:

| Ticket | Ponytail take | Keep? |
|--------|---------------|-------|
| INV-051 Resend webhook + FSM | Required for honest email delivery; one route file | **Yes** — not lazy to skip |
| INV-052 AsyncBoundary | **One shared component**, not N skeleton variants | **Yes** — implement once |
| INV-053 Channel wireframes | **~1hr markdown** citing `invitee_review_before_sending` | **Yes** — cheaper than rework |
| INV-054 Mark-as-sent | **~20 lines** after wa.me; avoids fake "delivered" | **Yes** |
| INV-055 Landing continuity | **Shared fonts in layout** — one CSS change | **Yes** |
| INV-056 Guest wireframes | Extend existing designs in markdown | **Yes** |
| INV-057 Mobile matrix | **CSS breakpoint** on existing matrix, not new page | **Yes** |
| INV-058 A11y | **antd defaults + contrast check** — ticket is checklist not framework | **Yes** |
| INV-059 Wayfinding | **One `SetupProgress` component** | **Yes** |
| INV-060 Paste import | **One paste handler** — CSV deferral | **Yes** |
| INV-061 Post-send recovery | **3 controller methods** — couples will need this day 1 | **Yes** |
| INV-062 Usability smoke | **Manual 3+3**, not a research program | **Yes** — cap at 1 day |
| INV-063 Onboarding edges | **Inline validation** in existing wizard | **Yes** — no new wizard |

**Not lazy to cut:** security (tokens, OTP hash, webhook verify), guest journey wireframes, delivery honesty.

**Canonical wave table** (use this, not the 8-wave table below):

| Wave | Tickets | Ships |
|------|---------|-------|
| W1 | INV-001–004, **064–065**, 005–008 | Rules, Next.js cutover, test infra, DB, Vercel, env |
| W2 | INV-011–018, 055 | Auth, theme, shell, continuity |
| W3 | INV-019–026, 052 | Landing, auth, onboarding, AsyncBoundary |
| W4 | INV-027–031, 057, 060 | Events, guests, matrix, paste |
| W5 | INV-032–036 | Studio |
| W6 | INV-037, 039, 053, 040–041, 054 | Email, channels, handoff |
| W7 | INV-056, 043–045, 051, 044 | Wireframes, delivery, share |
| W8 | INV-046–048, 058, 061, 062 | Public pages, a11y, recovery, smoke |
| W9 | INV-049–050, 059, 063 | Dashboard, wayfinding, onboarding edges |

*INV-038 cancelled. 9 PRs, not 63.*

---

## Plan Review Loop

| Round | plan-reviewer | ux-evaluator | Gate |
|-------|---------------|--------------|------|
| R1 | 84 | 58 | Fail |
| R2 | 89 | 80 | Fail |
| R3 | **92** ✅ | 88 | Arch pass |
| R3b | **92** ✅ | **91** ✅ | **Both pass** |

**Gate status:** ✅ **Plan approved** — both reviewers ≥90. Ready for implementation at W1.

### Architecture revisions applied (INV-051, schema, Wave 0)

**Wave 0 (infra cutover)** — added to W1 before product code:
- Remove `output: "export"` + retire GitHub Pages workflow
- Vercel project + Postgres (Neon/Vercel Postgres)
- Env matrix: `DATABASE_URL`, `BETTER_AUTH_*`, `RESEND_API_KEY`, `NEXT_PUBLIC_APP_URL`
- Local dev: Docker Postgres or Neon dev branch documented in README

**Data model (INV-006 expanded)** — publish explicit Prisma entities with `weddingId` on all tenant tables:

`User`, `Session`, `Wedding`, `WeddingMember`, `Event`, `GuestCircle`, `Guest`, `GuestEventAccess`, `InvitationTemplate`, `Invitation`, `LinkedChannel`, `OtpChallenge` (hashed code, TTL, rate limit), `Delivery` (FSM per channel), `Rsvp`, `Todo`, `Activity`

**Delivery FSM (INV-051):**
| Channel | States |
|---------|--------|
| Email | `queued` → `sent` → `delivered` → `opened` (Resend webhook at `/api/webhooks/resend`) |
| WhatsApp / SMS | `link_ready` → `user_confirmed_sent` → `opened` (user taps "I sent it" after deep link) |

**Public tokens:** crypto random tokens, optional expiry, rate-limited RSVP POST (idempotent).

**Testing (per ticket):** superseded by the **Testing Protocol** section — every ticket ships unit tests (Vitest) + e2e coverage (Playwright) and the suite must be green before the next ticket starts. The Wave 4 golden path (signup → share → guest RSVP) remains as a cumulative journey spec.

**Timeline:** **6–8 weeks** (was 4–6).

### UX revisions applied (INV-052–060)

| Ticket | Addresses |
|--------|-----------|
| INV-052 | Global loading skeletons, error toasts, retry on all async screens |
| INV-053 | Channel linking wireframes + settings UI (blocks share until linked) |
| INV-054 | Return from wa.me/sms + "Mark as sent" + delivery sync |
| INV-055 | Landing→app continuity (shared fonts/colors on first auth screen) |
| INV-056 | Guest `/i/[token]` + `/rsvp/[token]` wireframes before build |
| INV-057 | Mobile matrix: card stack layout + bulk select |
| INV-058 | A11y: contrast, focus rings, OTP labels, matrix keyboard nav |
| INV-059 | First-run wayfinding: highlight next step until first send |
| INV-060 | Paste-from-clipboard guest entry (CSV deferral substitute) |

**INV-046/047 blocked by INV-056** (wireframes first). **INV-040/041 blocked by INV-053**. **INV-045 blocked by INV-051**.

### Revised implementation waves

*Canonical schedule — matches Ponytail Round 2 table above.*

| Wave | Tickets | Ships |
|------|---------|-------|
| W1 | INV-001–004, **064–065**, 005–008 | Rules, Next.js cutover, test infra, DB schema+migration, Vercel, env |
| W2 | INV-011–018, 055 | Auth, theme, route groups, landing→app continuity |
| W3 | INV-019–026, 052 | Landing bridge, auth, onboarding, AsyncBoundary |
| W4 | INV-027–031, 057, 060 | Events, guests, matrix mobile, paste import |
| W5 | INV-032–036 | Invitation studio |
| W6 | INV-037, 039, 053, 040–041, 054 | Email + deep links, channel linking UX |
| W7 | INV-056, 043–045, 051, 044 | Wireframes, delivery FSM, share flow |
| W8 | INV-046–048, 058, 061, 062 | Public guest pages, RSVP, a11y, recovery, smoke |
| W9 | INV-049–050, 059, 063 | Dashboard, wayfinding, onboarding edges |

---

**All agents working on this plan MUST update ticket status when work is validated.**

### Where to update

1. **Plan frontmatter todos** (this file) — change `status: pending` → `in_progress` when starting, → `completed` when validated
2. **[`docs/TICKETS.md`](docs/TICKETS.md)** — mirror status in the ticket table (created in INV-004)

### Status values

| Status | When to set |
|--------|-------------|
| `pending` | Not started |
| `in_progress` | Agent actively working on this ticket |
| `completed` | All acceptance criteria met and validated |
| `cancelled` | Ticket superseded or descoped (note reason in TICKETS.md) |

### Testing Protocol (per ticket — hard gate)

**Every code ticket ships with unit tests and e2e coverage. The full test suite must be green before the ticket is marked `completed` and before the next ticket starts. No exceptions, no "fix tests later."**

**Stack** (set up in INV-065, before any product code):

| Kind | Tool | Location | Command |
|------|------|----------|---------|
| Unit / component | **Vitest** (+ React Testing Library, jsdom) | `*.test.ts(x)` colocated with source | `npm run test` |
| Repository integration | Vitest against a disposable test Postgres (Docker) | `packages/db` + repository specs | `npm run test` |
| E2e | **Playwright** | `apps/web/e2e/*.spec.ts` | `npm run test:e2e` |

**Unit test requirements by MVC layer** (tests mirror the architecture):

| Layer | What to test | What to mock |
|-------|-------------|--------------|
| Validators (`lib/validators/`) | Accept valid input; reject each invalid field with the right error | Nothing |
| Repositories (`lib/models/repositories/`) | CRUD round-trips, `weddingId` scoping (tenant isolation), unique constraints (slug, token) | Nothing — run against test Postgres |
| Controllers (`lib/controllers/`) | Happy path, authz rejection (`requireWeddingAccess`), validation failure, activity logged, domain errors thrown | Repositories + services |
| Services (`lib/services/`) | Domain DTO → vendor payload mapping, vendor error → typed `ServiceError`, link builders (`wa.me`, `sms:`) produce correct URIs | The SDK (Resend, Better Auth) |
| Views (`components/views/`) | Renders from props, user interaction fires the right callback/action, empty/loading/error states | Server actions |

**E2e requirements:**

- Every **UI ticket** gets a Playwright spec driving its acceptance criteria through the real page (e.g. INV-031: toggle a matrix cell → reload → persisted).
- Every **backend-only ticket** (repository/controller/service) is covered by unit tests plus the epic's journey spec once its consuming UI lands — it does not need its own e2e file.
- **Cumulative journey specs** grow per epic: auth (signup→login→logout), onboarding (signup→wizard→dashboard), guests (add→circle→matrix), studio (pick→edit→save), share (link channel→send→status), public (open `/i/[token]`→RSVP→admin sees it). The Wave 4+ golden path (signup → share → guest RSVP) stays green from then on.
- E2e runs against a real dev server with a seeded test database; external SDKs stubbed at the service layer via env flag (e.g. `EMAIL_PROVIDER=fake`).

**Gate mechanics:**

1. Write tests in the same ticket branch as the code — tests are part of the ticket's acceptance criteria, derived from its **Acceptance criteria** list (every criterion maps to ≥1 test).
2. Before marking `completed`: `npm run lint && npm run test && npm run test:e2e` all pass — including all previously green suites (**zero regressions**).
3. If a test cannot pass because of a defect in an already-`completed` ticket, reopen that ticket (`in_progress`), fix it, re-run the full suite, then resume.
4. Docs/wireframe tickets (INV-004, 053, 056, 062) have no test gate — their gate is the artifact committed and reviewed.

### Validation checklist (before marking `completed`)

- All acceptance criteria for the ticket are met
- **Unit tests written for every acceptance criterion and passing (`npm run test`)**
- **E2e spec written (UI tickets) or journey spec updated, and passing (`npm run test:e2e`)**
- **Full suite green — no regressions in previously passing tests**
- Code follows MVC + service layer rules (`.cursor/rules/`)
- `npm run lint` passes
- No Prisma/SDK imports outside designated layers
- Dependencies (blocked-by tickets) are already `completed`
- For UI tickets: page renders without error in `npm run dev`
- For UI tickets: implementation matches the design reference in `designs/` (see Design References table)
- **Ponytail:** shortest diff that meets acceptance criteria; mark shortcuts with `// ponytail:` comment

### Rules for agents

- Work tickets in dependency order — do not start a ticket until its **Blocked by** tickets are `completed`
- **Do not start the next ticket until the current ticket's unit + e2e tests pass and the full suite is green** (see Testing Protocol)
- One ticket in `in_progress` per agent at a time
- Mark `in_progress` immediately when starting; mark `completed` only after validation
- If a ticket is too large during implementation, split it and add new tickets to both this plan and `docs/TICKETS.md` — do not mark complete until the split children are done

---

## Atomic Tickets

### Epic 0: Coding Rules & Standards

#### INV-001: Create invitee-architecture.mdc
**Blocked by:** —  
**Files:** `.cursor/rules/invitee-architecture.mdc`

Create always-apply rule: MVC flow, folder map, forbidden imports, **+ reference `.cursor/rules/ponytail.mdc`** (climb the ladder before coding).

**Acceptance criteria:**
- `alwaysApply: true` in frontmatter
- Documents View → Action → Controller → Model/Service flow
- Lists all forbidden cross-layer imports

---

#### INV-002: Create invitee-mvc-layers.mdc
**Blocked by:** INV-001  
**Files:** `.cursor/rules/invitee-mvc-layers.mdc`

Single glob-scoped rule covering controllers, models, services, views, and server actions (ponytail: one file instead of five).

**Acceptance criteria:**
- Correct `globs` for `apps/web/lib/**` and `apps/web/app/**`, `components/**`
- SDK quarantine + no Prisma in views enforced
- Under 50 lines

---

#### INV-003: Update AGENTS.md
**Blocked by:** INV-001  
**Files:** `AGENTS.md`

Extend agent rules with architecture summary, folder structure, feature checklist, and link to `.cursor/rules/`.

**Acceptance criteria:**
- Documents MVC layers and `npm run dev/build/lint`
- Includes "when adding a feature" checklist: repository → controller → action → view
- References Cursor rules directory

---

#### INV-004: Create docs/TICKETS.md
**Blocked by:** INV-003  
**Files:** `docs/TICKETS.md`

Ticket tracker mirroring all INV-* tickets with status, blocked-by, design ref, and acceptance summary. Agent protocol included.

**Acceptance criteria:**
- Lists all tickets with status column
- No duplicate `CODING_STANDARDS.md` (ponytail)

---

### Epic 1: Foundation & Infrastructure

#### INV-005: Create packages/db workspace
**Blocked by:** INV-004, INV-064  
**Files:** `packages/db/package.json`, `packages/db/src/index.ts`, root `package.json` workspaces

Add `@wedding-card-planner/db` package exporting Prisma client singleton.

**Acceptance criteria:**
- Workspace registered in root `package.json`
- `packages/db` importable from `apps/web`
- Prisma CLI scripts available (`db:generate`, `db:migrate`)

---

#### INV-006: Define Prisma schema + initial migration
**Blocked by:** INV-005  
**Files:** `packages/db/prisma/schema.prisma`, initial migration

Full schema with `weddingId` on all tenant tables: User, Session, Wedding, WeddingMember, Event, GuestCircle, Guest, GuestEventAccess, InvitationTemplate, Invitation, LinkedChannel, OtpChallenge, Delivery (per-channel FSM), Rsvp, Todo, Activity. Indexes on `weddingId`, `token`, `guestId`.

**Acceptance criteria:**
- All models from plan defined with relations and indexes
- `prisma migrate dev` runs successfully
- Better Auth tables included or compatible

---

#### INV-007: Remove static export; configure Vercel
**Blocked by:** INV-005  
**Files:** `apps/web/next.config.ts`, `vercel.json`, `.github/workflows/deploy.yml`, `README.md`

Remove `output: "export"`. Add Vercel project config. Retire or disable GitHub Pages workflow.

**Acceptance criteria:**
- `next.config.ts` has no static export
- `vercel.json` points to `apps/web`
- README documents Vercel deploy + migration runbook (preview migrate, prod promote, forward-fix rollback)

---

#### INV-008: Add .env.example
**Blocked by:** INV-007  
**Files:** `.env.example`, `README.md`

Document `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `RESEND_API_KEY`, `TWILIO_*`.

**Acceptance criteria:**
- All required env vars listed with descriptions
- No secret values committed

---

#### INV-009: ~~Scaffold MVC folder structure~~ **CANCELLED**
ponytail: create `lib/controllers/`, `lib/models/repositories/`, etc. when the first file in that layer is written — no empty scaffold.

---

#### INV-010: ~~Define service interfaces~~ **CANCELLED**
ponytail: types and SDK imports live in each `lib/services/*.ts` file; add `interfaces/` only when a second provider exists.

---

#### INV-011: Implement AuthService + Better Auth provider
**Blocked by:** INV-006  
**Files:** `lib/services/auth.service.ts`

Wrap Better Auth in `auth.service.ts` — **only file** importing `better-auth`.

**Acceptance criteria:**
- `getSession()`, `signIn()`, `signUp()`, `signOut()` exposed via interface
- Factory exports singleton in `auth.service.ts`

---

#### INV-012: Wire Better Auth API route and middleware
**Blocked by:** INV-011  
**Files:** `app/api/auth/[...all]/route.ts`, `middleware.ts`

Auth API handler and route protection for `/w/*` and `/onboarding` using `AuthService`.

**Acceptance criteria:**
- Unauthenticated users redirected to `/login?redirect=...`
- Auth routes (`/login`, `/signup`) accessible without session

---

#### INV-013: Domain errors and auth helpers
**Blocked by:** INV-004  
**Files:** `lib/errors/domain-error.ts`, `lib/auth/require-session.ts`, `lib/auth/require-wedding-access.ts`

Shared `DomainError`, `requireSession()`, `requireWeddingAccess(slug, userId, role)`.

**Acceptance criteria:**
- Used by controllers (not views)
- `requireWeddingAccess` checks `WeddingMember` role

---

#### INV-014: Activity repository and controller patterns
**Blocked by:** INV-006  
**Files:** `lib/models/repositories/activity.repository.ts`

`ActivityRepository.create()` and `listByWedding()` for the dashboard feed.

**Acceptance criteria:**
- Returns `ActivityDTO[]`
- Only repository imports Prisma

---

### Epic 2: Design System & App Shell

#### INV-015: Update brand design tokens
**Blocked by:** INV-004  
**Files:** global CSS + font loading (currently `src/index.css` + `index.html`; `apps/web/app/globals.css` + `layout.tsx` post-migration), `lib/theme/antd-theme.ts`  
**Design reference:** [`designs/stitch_digital_wedding_invitation_suite/heritage_modernity/DESIGN.md`](designs/stitch_digital_wedding_invitation_suite/heritage_modernity/DESIGN.md)

Apply tokens from DESIGN.md: `primary-container` #800020, `background` #fbf9f5, Playfair Display, Inter, gold `tertiary-container` #cca730.

**Acceptance criteria:**
- CSS variables updated
- Google Fonts loaded for Playfair + Inter
- Marketing pages still render correctly

---

#### INV-016: Install Ant Design and configure Invitee theme
**Blocked by:** INV-015  
**Files:** `package.json`, `components/providers/AntdProvider.tsx`, `lib/theme/antd-theme.ts`, `app/(app)/layout.tsx`  
**Design reference:** [`heritage_modernity/DESIGN.md`](designs/stitch_digital_wedding_invitation_suite/heritage_modernity/DESIGN.md) — map all color/typography/radius tokens to antd `ConfigProvider`

Install `antd` and `@ant-design/nextjs-registry`. Create `AntdProvider` with `ConfigProvider` theme tokens matching Invitee brand. Wrap `(app)` and `(auth)` route groups.

**Acceptance criteria:**
- `colorPrimary: #800020`, cream backgrounds, gold accent, Inter font
- SSR works via `AntdRegistry` (no hydration style flash)
- antd components render correctly in app shell
- Marketing `(marketing)` routes do NOT load antd CSS
- No business logic in provider components

**Key antd components used across app:**

| Feature | antd components |
|---------|-----------------|
| Forms (auth, onboarding) | `Form`, `Input`, `DatePicker`, `Steps` |
| Events, guests | `Table`, `Modal`, `Switch`, `Upload` (CSV) |
| Access matrix | `Table` with `Checkbox` |
| Studio | `Card`, `Tabs`, `ColorPicker` |
| Share | `Modal`, `Radio`, `Empty`, `Tag` |
| Dashboard | `Card`, `Statistic`, `Timeline`, `List` |
| Settings/channels | `Card`, `Button`, `Badge` |

---

#### INV-017: Build app shell layout
**Blocked by:** INV-016, INV-018  
**Files:** `components/app/Sidebar.tsx`, `Topbar.tsx`, `app/(app)/w/[slug]/layout.tsx`

Sidebar nav: Dashboard, Events, Guests, Studio, Share, RSVP, Settings. Card-based layout.

**Acceptance criteria:**
- Active route highlighted
- Responsive collapse on mobile
- Wedding slug shown in header

---

#### INV-018: Create route groups
**Blocked by:** INV-007  
**Files:** `app/(marketing)/`, `app/(auth)/`, `app/(app)/`, `app/(public)/`

Scaffold route group folders with placeholder layouts.

**Acceptance criteria:**
- Four route groups exist with layouts
- Marketing layout keeps Navbar + Footer

---

### Epic 3: Landing Bridge & Auth UI

#### INV-019: Update Navbar CTAs
**Blocked by:** INV-018  
**Files:** `components/Navbar.tsx`

Replace Calendly-primary CTA with "Get Started" → `/signup`. Add "Log in" → `/login`.

**Acceptance criteria:**
- Desktop and mobile nav updated
- "Get a quote" demoted to secondary/footer

---

#### INV-020: Update Hero CTAs and move landing page
**Blocked by:** INV-019  
**Files:** `components/Hero.tsx`, `app/(marketing)/page.tsx`

Primary CTA → `/signup`. Move existing landing to `(marketing)` route group.

**Acceptance criteria:**
- `/` still renders landing page
- No broken section anchors

---

#### INV-021: Build login page
**Blocked by:** INV-012, INV-016, INV-018  
**Files:** `app/(auth)/login/page.tsx`, `components/views/auth/LoginForm.tsx`, `lib/actions/auth.ts`  
**Design reference:** [`invitee_login_editorial_split_variant/`](designs/stitch_digital_wedding_invitation_suite/invitee_login_editorial_split_variant/) — match split-screen editorial layout, burgundy panel, Playfair heading

Split-screen auth layout. Form calls `authService.signIn()` via thin server action.

**Acceptance criteria:**
- Successful login redirects to `/onboarding` or last wedding dashboard
- Errors displayed inline
- No Better Auth import outside provider

---

#### INV-022: Build signup page
**Blocked by:** INV-021  
**Files:** `app/(auth)/signup/page.tsx`, `components/views/auth/SignupForm.tsx`  
**Design reference:** [`invitee_login_editorial_split_variant/`](designs/stitch_digital_wedding_invitation_suite/invitee_login_editorial_split_variant/) — same layout as login, signup copy

Signup form with email/password. Redirects to `/onboarding` on success.

**Acceptance criteria:**
- Same visual style as login
- Validates input with Zod

---

### Epic 4: Onboarding

#### INV-023: Wedding repository, DTOs, validators
**Blocked by:** INV-006  
**Files:** `lib/models/repositories/wedding.repository.ts`, `lib/validators/wedding.schema.ts`

CRUD methods: `create`, `findBySlug`, `listForUser`. Zod schema for onboarding input.

**Acceptance criteria:**
- Returns `WeddingDTO`, never raw Prisma types
- Slug generation included

---

#### INV-024: WeddingController.create
**Blocked by:** INV-023, INV-013, INV-014  
**Files:** `lib/controllers/wedding.controller.ts`, `lib/actions/wedding.ts`

Create wedding with default events (Haldi, Mehendi/Sangeet, Wedding, Reception) and guest circles (Family, Friends, Office). Log activity.

**Acceptance criteria:**
- Validates input, checks auth
- Creates Wedding + Events + GuestCircles in transaction
- Returns `{ slug }` for redirect

---

#### INV-025: Onboarding wizard views
**Blocked by:** INV-016, INV-018  
**Files:** `app/(app)/onboarding/page.tsx`, `components/views/onboarding/*.tsx`  
**Design reference:** [`invitee_create_your_wedding/`](designs/stitch_digital_wedding_invitation_suite/invitee_create_your_wedding/) — couple form + live invite preview card on right

3-step wizard: couple names + date, event toggles, theme picker. Reuse WorkflowSection UX patterns.

**Acceptance criteria:**
- Step indicator and back/next navigation
- Client-side form state only; submission via server action

---

#### INV-026: Onboarding server actions and redirect
**Blocked by:** INV-024, INV-025  
**Files:** `lib/actions/wedding.ts`, onboarding page wiring

Wire wizard submit to `WeddingController.create()`. Redirect to `/w/{slug}/dashboard`.

**Acceptance criteria:**
- End-to-end: signup → onboarding → dashboard URL
- Errors shown on wizard step

---

### Epic 5: Events

#### INV-027: Event backend (repository, controller, actions)
**Blocked by:** INV-024  
**Files:** `event.repository.ts`, `event.controller.ts`, `event.schema.ts`, `lib/actions/events.ts`

CRUD + reorder + toggle active. All methods require wedding access.

**Acceptance criteria:**
- `create`, `update`, `delete`, `reorder`, `toggleActive` implemented
- Activity logged on changes

---

#### INV-028: Events page UI
**Blocked by:** INV-027, INV-017  
**Files:** `app/(app)/w/[slug]/events/page.tsx`, `components/views/events/*.tsx`  
**Design reference:** [`invitee_events_empty_state/`](designs/stitch_digital_wedding_invitation_suite/invitee_events_empty_state/) (empty), [`invitee_add_event/`](designs/stitch_digital_wedding_invitation_suite/invitee_add_event/) (add/edit modal)

Event list with add/edit modal, date/time/venue fields, active toggle, drag reorder.

**Acceptance criteria:**
- Matches WorkflowSection step 01 patterns
- Page is thin; data from controller via RSC

---

### Epic 6: Guests & Access Matrix

#### INV-029: Guest circles backend + UI
**Blocked by:** INV-024  
**Files:** `guest-circle.repository.ts`, `guest.controller.ts` (circles), `components/views/guests/CircleManager.tsx`

Create, rename, delete circles.

**Acceptance criteria:**
- Default circles from onboarding editable
- Cannot delete circle with guests (show error)

---

#### INV-030: Guest list backend + UI
**Blocked by:** INV-029  
**Files:** `guest.repository.ts`, `guest.controller.ts`, `components/views/guests/GuestTable.tsx`  
**Design reference:** [`invitee_organize_guests/`](designs/stitch_digital_wedding_invitation_suite/invitee_organize_guests/) (populated), [`invitee_guests_empty_state/`](designs/stitch_digital_wedding_invitation_suite/invitee_guests_empty_state/) (empty)

Guest CRUD, search, filter by circle, CSV import.

**Acceptance criteria:**
- Table with name, circle, contact, status columns
- Paste-from-clipboard bulk add (INV-060); no CSV in MVP

---

#### INV-031: Access matrix UI + toggle action
**Blocked by:** INV-027, INV-030  
**Files:** `components/views/guests/AccessMatrix.tsx`, `GuestController.toggleEventAccess()`  
**Design reference:** [`invitee_event_access_matrix/`](designs/stitch_digital_wedding_invitation_suite/invitee_event_access_matrix/) — "Who is invited to what?" grid

Checkbox grid (guests × events). Persists `GuestEventAccess` on toggle.

**Acceptance criteria:**
- Port ChaosSection spreadsheet UX
- Optimistic UI with server action fallback

---

### Epic 7: Invitation Studio

#### INV-032: Seed templates + template repository
**Blocked by:** INV-006  
**Files:** `packages/db/prisma/seed.ts`, `invitation-template.repository.ts`

Seed Haldi, Sangeet, Wedding, and Reception themes with PNG preview URLs (`public/*_invite.png`, matching `src/components/TemplateGallery.tsx`).

**Acceptance criteria:**
- `prisma db seed` populates templates
- `configJson` constrains editable theme tokens

---

#### INV-033: Studio template gallery page
**Blocked by:** INV-032, INV-017  
**Files:** `app/(app)/w/[slug]/studio/page.tsx`, `components/views/studio/TemplateGallery.tsx`  
**Design reference:** [`invitee_choose_invitation_design_regenerated/`](designs/stitch_digital_wedding_invitation_suite/invitee_choose_invitation_design_regenerated/)

Horizontal/grid gallery reusing existing TemplateGallery layout. Select template per event.

**Acceptance criteria:**
- Templates loaded from DB
- Select creates draft Invitation record

---

#### INV-034: Invitation repository, controller, schema
**Blocked by:** INV-032  
**Files:** `invitation.repository.ts`, `invitation.controller.ts`, `invitation.schema.ts`

Save/load `contentJson`, update status (draft/published).

**Acceptance criteria:**
- Content validated against template `configJson` constraints

---

#### INV-035: Card renderer components
**Blocked by:** INV-034  
**Files:** `components/views/studio/renderers/*.tsx`

One renderer per template slug. Reads `contentJson` + theme tokens.

**Acceptance criteria:**
- Renders couple names, event details, venue, date
- Design integrity preserved per template

---

#### INV-036: Personalization editor
**Blocked by:** INV-035, INV-033  
**Files:** `app/(app)/w/[slug]/studio/[invitationId]/page.tsx`, `components/views/studio/Editor.tsx`  
**Design reference:** [`invitee_customize_invitation/`](designs/stitch_digital_wedding_invitation_suite/invitee_customize_invitation/) — split pane preview + form

Split pane: live preview + content form. Auto-save drafts.

**Acceptance criteria:**
- Edits reflect in preview in real time
- Save calls `InvitationController.update()`

---

### Epic 8: Service Layer Implementations

#### INV-037: EmailService + Resend provider
**Blocked by:** INV-004  
**Files:** `lib/services/email.service.ts`

`sendInvite()`, `sendVerification()`. Resend imported **only** in this file.

---

#### INV-038: ~~Twilio SMS~~ **DEFERRED post-MVP**
ponytail: MVP uses `sms:` and `wa.me` deep links only. Add Twilio when automated SMS is required.

---

#### INV-039: WhatsApp + SMS link services
**Blocked by:** INV-037  
**Files:** `lib/services/whatsapp.service.ts`, `lib/services/sms.service.ts`

`buildInviteLink()` (wa.me), `buildSmsLink()` (`sms:` URI). OTP orchestration inline in `channel.controller.ts` (no separate OtpService).

### Epic 9: Channel Linking

#### INV-040: Channel repository, controller, settings UI
**Blocked by:** INV-039, INV-017, **INV-053**  
**Files:** `channel.repository.ts`, `channel.controller.ts`, `app/(app)/w/[slug]/settings/channels/page.tsx`

Three link cards: WhatsApp, SMS, Email. Connect/disconnect flow.

**Acceptance criteria:**
- Shows verified/unverified status per channel
- `listVerified()` used by share hub gate

---

#### INV-041: Channel OTP verification flow
**Blocked by:** INV-040  
**Files:** `ChannelController.link()`, `ChannelController.verify()`, channel actions

Send OTP via channel controller (inline), verify code, set `verified=true`.

**Acceptance criteria:**
- Cannot send invites from unverified channel
- Unlinking last channel blocked with clear message

---

#### INV-042: Share hub empty state gate
**Blocked by:** INV-040, INV-017  
**Files:** `app/(app)/w/[slug]/share/page.tsx`, `components/views/share/NoChannelsGate.tsx`

If zero verified channels, show empty state CTA → channel settings.

**Acceptance criteria:**
- Send button disabled without channels
- Link to `/w/[slug]/settings/channels`

---

### Epic 10: Distribution

#### INV-043: Delivery backend (repository, controller, sendInvites)
**Blocked by:** INV-034, INV-030, INV-039, INV-040  
**Files:** `delivery.repository.ts`, `delivery.controller.ts`, `lib/actions/delivery.ts`

Create Delivery records with tokens. Route to Email/SMS/WhatsApp services. Filter guests by contact field.

**Acceptance criteria:**
- `sendInvites()` validates channel is linked + verified
- Skips guests missing required contact with count returned

---

#### INV-044: SendInviteModal with channel picker
**Blocked by:** INV-042, INV-043  
**Files:** `components/views/share/SendInviteModal.tsx`, `ChannelPicker.tsx`  
**Design reference:** [`invitee_choose_invitation_audience/`](designs/stitch_digital_wedding_invitation_suite/invitee_choose_invitation_audience/), [`invitee_personalize_sharing_message/`](designs/stitch_digital_wedding_invitation_suite/invitee_personalize_sharing_message/), [`invitee_review_before_sending/`](designs/stitch_digital_wedding_invitation_suite/invitee_review_before_sending/) — multi-step send flow

Guest selection, medium picker (1 pre-selected, 2+ radio cards), message preview, confirm.

**Acceptance criteria:**
- Only shows linked verified channels
- WhatsApp opens wa.me; email sends via EmailService

---

#### INV-045: Delivery status board
**Blocked by:** INV-043, INV-044, **INV-051**  
**Files:** `components/views/share/DeliveryBoard.tsx`  
**Design reference:** [`invitee_delivery_progress/`](designs/stitch_digital_wedding_invitation_suite/invitee_delivery_progress/) — "Sending Invitations" progress UI

Table: guest, channel, status (sent/delivered/opened), timestamp.

**Acceptance criteria:**
- Status updates on email webhook or `/i/[token]` open
- Filter by channel and status

---

### Epic 11: Public Pages & RSVP

#### INV-046: Public invite page
**Blocked by:** INV-035, INV-043, **INV-056**  
**Files:** `app/(public)/i/[token]/page.tsx`, `components/views/public/InviteView.tsx`

Mobile-first invite render. Log `openedAt` on load. RSVP CTA.

**Acceptance criteria:**
- Invalid token shows 404
- Uses card renderer with invitation contentJson
- No auth required

---

#### INV-047: Public RSVP page
**Blocked by:** INV-046, **INV-056**  
**Files:** `app/(public)/rsvp/[token]/page.tsx`, `components/views/public/RsvpForm.tsx`

Accept/decline per event, headcount, dietary preferences.

**Acceptance criteria:**
- Writes Rsvp records via `RsvpController.submit()`
- Thank-you state after submit

---

#### INV-048: RSVP admin dashboard
**Blocked by:** INV-047  
**Files:** `app/(app)/w/[slug]/rsvp/page.tsx`, `rsvp.repository.ts`, `rsvp.controller.ts`  
**Design reference:** [`invitee_responses_dashboard/`](designs/stitch_digital_wedding_invitation_suite/invitee_responses_dashboard/)

Aggregate headcount per event, dietary breakdown, per-guest status filters.

**Acceptance criteria:**
- Stats cards per event
- Filterable guest RSVP table

---

### Epic 12: Command Center

#### INV-049: Todo backend + widgets
**Blocked by:** INV-024, INV-014  
**Files:** `todo.repository.ts`, `todo.controller.ts`, `components/views/dashboard/TodoList.tsx`

CRUD todos with priority, due date, check-off.

**Acceptance criteria:**
- Checked todos visually distinct
- Sorted by priority then due date

---

#### INV-050: Dashboard command center
**Blocked by:** INV-049, INV-045, INV-048, INV-017  
**Files:** `app/(app)/w/[slug]/dashboard/page.tsx`, `components/views/dashboard/*.tsx`  
**Design reference:** [`invitee_wedding_dashboard_empty/`](designs/stitch_digital_wedding_invitation_suite/invitee_wedding_dashboard_empty/) (empty), [`invitee_wedding_dashboard_active_state/`](designs/stitch_digital_wedding_invitation_suite/invitee_wedding_dashboard_active_state/) (active)

Countdown, stats (guests, confirmed, sent, opened), activity feed, todo widget.

**Acceptance criteria:**
- Port Hero mockup visual language with real data
- Activity feed from ActivityRepository
- Page loads under 30 lines (thin RSC)

---

### Epic 13: Plan Review Revisions (Round 1 feedback)

#### INV-051: Delivery FSM + Resend webhook
**Blocked by:** INV-043  
**Files:** `delivery.controller.ts`, `app/api/webhooks/resend/route.ts`

Per-channel FSM. **Acceptance:** Resend signature verification, idempotent webhook upsert, dead-letter log on failure; WA/SMS `user_confirmed_sent` via INV-054.

---

#### INV-052: Global async UI states
**Blocked by:** INV-016  
**Files:** `components/views/shared/AsyncBoundary.tsx`, antd Skeleton/Result patterns

Loading skeletons, error toasts with retry, empty-in-context states on every data-fetching screen. Apply in W3+ UI tickets.

---

#### INV-053: Channel linking UX wireframes + settings UI
**Blocked by:** INV-016  
**Files:** `docs/wireframes/channels.md` (required artifact), `settings/channels/page.tsx`

**Gate:** `docs/wireframes/channels.md` committed and reviewed before INV-040/041 start. Wireframe: link/verify/fail/retry, inline Share blocker.

---

#### INV-054: External send handoff return path
**Blocked by:** INV-039, INV-044  
**Files:** `components/views/share/MarkSentButton.tsx`, delivery controller

After wa.me/sms deep link: "I sent it" confirmation, partial-send resume, delivery status sync.

---

#### INV-055: Landing→app brand continuity
**Blocked by:** INV-015, INV-016  
**Files:** `(auth)/layout.tsx`, onboarding entry

Shared Playfair/Inter/burgundy on first authenticated screen; signup success copy → onboarding handoff.

---

#### INV-056: Public guest page wireframes
**Blocked by:** INV-004  
**Files:** `docs/wireframes/public-invite.md`, `docs/wireframes/public-rsvp.md`

**Gate:** wireframe docs committed before INV-046/047. Scope: mobile-first, expired/invalid token, +1, per-event RSVP, edit RSVP, offline/slow, wrong number, .ics download, confirmation. **A11y:** WCAG AA contrast, focus order, screen-reader labels on public forms (extend INV-058).

---

#### INV-057: Mobile access matrix
**Blocked by:** INV-031  
**Files:** `AccessMatrix.tsx` responsive layout

Card/stack on mobile, bulk "select all for event," undo last toggle.

---

#### INV-058: Accessibility baseline
**Blocked by:** INV-016  
**Files:** documented in INV-004 TICKETS.md checklist

WCAG AA contrast on burgundy buttons, focus rings, OTP `aria-label`, matrix keyboard nav, `aria-live` on delivery progress.

---

#### INV-059: First-run wayfinding
**Blocked by:** INV-017, INV-042  
**Files:** `components/app/SetupProgress.tsx`

Highlight next step (Guests → Studio → Channels → Share) until first invite sent; reduces 7-item nav overload.

---

#### INV-060: Paste-from-clipboard guest entry
**Blocked by:** INV-030  
**Files:** `GuestTable.tsx` paste handler

Parse tab/comma-separated names+phones from clipboard as CSV deferral substitute.

---

#### INV-061: Post-send recovery
**Blocked by:** INV-044, INV-051  
**Files:** `delivery.controller.ts`, `components/views/share/RecoveryActions.tsx`

Resend to one guest, edit personalization before resend, cancel pending delivery. Acceptance on Share + delivery progress screens.

---

#### INV-062: Usability validation plan
**Blocked by:** INV-056, INV-053  
**Files:** `docs/usability/smoke-test-plan.md`

3 couples: matrix + share completion. 3 guests: invite → RSVP on mobile. **Pass gate:** all 6 complete without blocker; any P0 finding blocks W9 until fixed.

---

#### INV-063: Onboarding edge cases
**Blocked by:** INV-025, INV-026  
**Files:** onboarding views + `wedding.controller.ts`

Inline validation errors, duplicate wedding name handling, skip/defer optional events step, "invite co-planner" CTA (schema-ready, can stub).

---

### Epic 14: Platform Cutover & Test Infrastructure (added after Vite migration review)

#### INV-064: Migrate Vite SPA to Next.js 15 monorepo
**Blocked by:** INV-004  
**Files:** `apps/web/` (new), root `package.json` workspaces, move `src/components/*` → `apps/web/components/`, `public/*` → `apps/web/public/`, remove `vite.config.ts` + root Vite files

The repo is currently a flat Vite + React SPA at the root. Recreate the `apps/web` Next.js 15 App Router layout the rest of this plan assumes; port the existing marketing components unchanged.

**Acceptance criteria:**
- `npm run dev` serves the landing page at `/` via Next.js with all existing sections rendering (Hero, Workflow, Chaos, TemplateGallery, TrustMetrics, PrinterPartner, Footer)
- Root workspaces configured (`apps/*`, `packages/*`); Vite config and root `src/` removed
- Tailwind v4 styling and fonts unchanged (visual parity with the Vite build)
- Existing GitHub Pages deploy retired or disabled (superseded by INV-007 Vercel cutover)

**Tests:** e2e — Playwright spec loads `/` and asserts each landing section is visible (this is also the first spec proving INV-065 infra works).

---

#### INV-065: Test infrastructure (Vitest + Playwright + gate)
**Blocked by:** INV-064  
**Files:** `vitest.config.ts`, `apps/web/e2e/playwright.config.ts`, `packages/db` test-database setup (Docker compose or script), root `package.json` scripts

Set up the Testing Protocol stack before any product ticket: Vitest (+ React Testing Library, jsdom), Playwright, disposable test Postgres, and the `test` / `test:e2e` npm scripts used as the per-ticket gate.

**Acceptance criteria:**
- `npm run test` runs Vitest across `apps/web` and `packages/db`
- `npm run test:e2e` boots the dev server with seeded test DB and runs Playwright
- One passing example of each: unit test, component test, e2e spec (landing page from INV-064)
- CI-ready: both commands exit non-zero on failure
- Service-layer fake providers switchable via env (e.g. `EMAIL_PROVIDER=fake`) documented

---

## Ticket Dependency Graph (summary)

```mermaid
flowchart TD
  E0[Epic0: INV-001 to 004 Rules] --> E1[Epic1: INV-005 to 014 Foundation]
  E1 --> E2[Epic2: INV-015 to 018 Design]
  E1 --> E3[Epic3: INV-019 to 022 Auth UI]
  E2 --> E3
  E3 --> E4[Epic4: INV-023 to 026 Onboarding]
  E4 --> E5[Epic5: INV-027 to 028 Events]
  E4 --> E6[Epic6: INV-029 to 031 Guests]
  E5 --> E6
  E4 --> E7[Epic7: INV-032 to 036 Studio]
  E1 --> E8[Epic8: INV-037 to 039 Services]
  E8 --> E9[Epic9: INV-040 to 042 Channels]
  E7 --> E10[Epic10: INV-043 to 045 Distribution]
  E9 --> E10
  E6 --> E10
  E10 --> E11[Epic11: INV-046 to 048 RSVP]
  E4 --> E12[Epic12: INV-049 to 050 Dashboard]
  E11 --> E12
  E10 --> E12
```

---

## Implementation Order

Work tickets in dependency order (see **Blocked by** on each ticket):

1. INV-001 → INV-004 (coding rules + ticket tracker)
2. INV-064 → INV-065 (Next.js migration + test infrastructure — gate for all subsequent tickets)
3. INV-005 → INV-014 (foundation)
4. INV-015 → INV-018 (design + route groups) — parallel with INV-019 after INV-018
5. INV-019 → INV-022 (landing bridge + auth UI)
6. INV-023 → INV-026 (onboarding)
7. INV-027 → INV-028 (events)
8. INV-029 → INV-031 (guests + matrix)
9. INV-032 → INV-036 (invitation studio)
10. INV-037, INV-039 (email + deep-link services)
11. INV-040 → INV-042 (channel linking)
12. INV-043 → INV-045 (distribution)
13. INV-046 → INV-048 (public + RSVP)
14. INV-049 → INV-050 (dashboard)

Estimated effort: **8–10 weeks** for a single developer building the full brief with production-quality UI (was 6–8; per-ticket unit + e2e testing under the Testing Protocol adds ~25%).
