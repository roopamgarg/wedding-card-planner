# Epic 1: Foundation & Infrastructure

**Tickets:** INV-005–014 (009/010 cancelled) · **Wave:** W1–W2 · **Blocked by:** Epic 0, Epic 14
**Shared context:** [00-overview.md](00-overview.md)

Database package, Prisma schema, Vercel cutover, env, auth service, shared helpers.

**Epic e2e journey spec:** auth journey (signup → login → logout) once INV-011/012 land with Epic 3 UI.

---

## INV-005: Create packages/db workspace
**Blocked by:** INV-004, INV-064
**Files:** `packages/db/package.json`, `packages/db/src/index.ts`, root `package.json` workspaces

Add `@wedding-card-planner/db` package exporting Prisma client singleton.

**Acceptance criteria:**
- Workspace registered in root `package.json`
- `packages/db` importable from `apps/web`
- Prisma CLI scripts available (`db:generate`, `db:migrate`)

---

## INV-006: Define Prisma schema + initial migration
**Blocked by:** INV-005
**Files:** `packages/db/prisma/schema.prisma`, initial migration

Full schema with `weddingId` on all tenant tables: `User`, `Session`, `Wedding`, `WeddingMember`, `Event`, `GuestCircle`, `Guest`, `GuestEventAccess`, `InvitationTemplate`, `Invitation`, `LinkedChannel`, `OtpChallenge` (hashed code, TTL, rate limit), `Delivery` (per-channel FSM), `Rsvp`, `Todo`, `Activity`. Indexes on `weddingId`, `token`, `guestId`.

```prisma
enum DeliveryStatus { queued sent delivered opened link_ready user_confirmed_sent failed }
enum ChannelType { WHATSAPP SMS EMAIL }

model Wedding { id slug partner1 partner2 date themeId ownerId @@index([slug]) }
model OtpChallenge { id userId channelType hashedCode expiresAt attempts @@index([userId]) }
model Delivery {
  id invitationId guestId token channel senderChannelId
  status DeliveryStatus sentAt openedAt
  @@unique([token]) @@index([weddingId])
}
```

**Acceptance criteria:**
- All models defined with relations and indexes
- `prisma migrate dev` runs successfully
- Better Auth tables included or compatible

**Public tokens:** crypto random, optional expiry, rate-limited RSVP POST (idempotent).

---

## INV-007: Remove static export; configure Vercel
**Blocked by:** INV-005
**Files:** `vercel.json`, `.github/workflows/deploy.yml`, `README.md`

Vercel project config; retire GitHub Pages workflow. (The `output: "export"` removal is moot — the Vite migration in INV-064 already replaced that config; this ticket is the Vercel cutover.)

**Acceptance criteria:**
- `vercel.json` points to `apps/web`
- README documents Vercel deploy + migration runbook (preview migrate, prod promote, forward-fix rollback)
- GitHub Pages workflow removed/disabled

---

## INV-008: Add .env.example
**Blocked by:** INV-007
**Files:** `.env.example`, `README.md`

Document `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `RESEND_API_KEY`, `NEXT_PUBLIC_APP_URL`.

**Acceptance criteria:**
- All required env vars listed with descriptions
- No secret values committed

---

## INV-009: ~~Scaffold MVC folder structure~~ **CANCELLED**
ponytail: create folders when the first file in that layer is written.

## INV-010: ~~Define service interfaces~~ **CANCELLED**
ponytail: types live in each `lib/services/*.ts`; add `interfaces/` only when a second provider exists.

---

## INV-011: Implement AuthService + Better Auth provider
**Blocked by:** INV-006
**Files:** `lib/services/auth.service.ts`

Wrap Better Auth — **only file** importing `better-auth`.

**Acceptance criteria:**
- `getSession()`, `signIn()`, `signUp()`, `signOut()` exposed
- Singleton export from `auth.service.ts`

**Tests (unit):** service methods mock the Better Auth SDK; vendor errors → typed `ServiceError`.

---

## INV-012: Wire Better Auth API route and middleware
**Blocked by:** INV-011
**Files:** `app/api/auth/[...all]/route.ts`, `middleware.ts`

Auth API handler and route protection for `/w/*` and `/onboarding` using `AuthService`.

**Acceptance criteria:**
- Unauthenticated users redirected to `/login?redirect=...`
- Auth routes (`/login`, `/signup`) accessible without session

**Tests:** unit — middleware redirect logic; e2e (with Epic 3) — protected route redirects to login.

---

## INV-013: Domain errors and auth helpers
**Blocked by:** INV-004
**Files:** `lib/errors/domain-error.ts`, `lib/auth/require-session.ts`, `lib/auth/require-wedding-access.ts`

Shared `DomainError`, `requireSession()`, `requireWeddingAccess(slug, userId, role)`.

**Acceptance criteria:**
- Used by controllers (not views)
- `requireWeddingAccess` checks `WeddingMember` role
- Role set and permission boundaries defined here (owner / co-planner at minimum)

**Tests (unit):** access granted per role, denied for non-member, denied below `minRole`.

---

## INV-014: Activity repository and controller patterns
**Blocked by:** INV-006
**Files:** `lib/models/repositories/activity.repository.ts`

`ActivityRepository.create()` and `listByWedding()` for the dashboard feed.

**Acceptance criteria:**
- Returns `ActivityDTO[]`
- Only repository imports Prisma

**Tests (unit/integration):** create + list round-trip against test Postgres; `weddingId` scoping (activities of wedding A invisible to wedding B).
