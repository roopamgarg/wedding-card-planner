# Epic 14: Platform Cutover & Test Infrastructure

**Tickets:** INV-064–065 · **Wave:** W1 (immediately after Epic 0, before all product code)
**Shared context:** [00-overview.md](00-overview.md)

The repo is a flat Vite + React SPA at the root; the rest of the plan assumes a Next.js 15 `apps/web` monorepo. This epic performs the cutover and stands up the Testing Protocol stack that gates every subsequent ticket.

---

## INV-064: Migrate Vite SPA to Next.js 15 monorepo
**Blocked by:** INV-004
**Files:** `apps/web/` (new), root `package.json` workspaces, move `src/components/*` → `apps/web/components/`, `public/*` → `apps/web/public/`, remove `vite.config.ts` + root Vite files

Recreate the `apps/web` Next.js 15 App Router layout; port the existing marketing components unchanged.

**Acceptance criteria:**
- `npm run dev` serves the landing page at `/` via Next.js with all existing sections rendering (Hero, Workflow, Chaos, TemplateGallery, TrustMetrics, PrinterPartner, Footer)
- Root workspaces configured (`apps/*`, `packages/*`); Vite config and root `src/` removed
- Tailwind v4 styling and fonts unchanged (visual parity with the Vite build)
- Existing GitHub Pages deploy retired or disabled (superseded by INV-007 Vercel cutover)

**Tests:** e2e — Playwright spec loads `/` and asserts each landing section is visible (also the first spec proving INV-065 infra works).

---

## INV-065: Test infrastructure (Vitest + Playwright + gate)
**Blocked by:** INV-064
**Files:** `vitest.config.ts`, `apps/web/e2e/playwright.config.ts`, `packages/db` test-database setup (Docker compose or script), root `package.json` scripts

Set up the Testing Protocol stack before any product ticket: Vitest (+ React Testing Library, jsdom), Playwright, disposable test Postgres, and the `test` / `test:e2e` npm scripts used as the per-ticket gate.

**Acceptance criteria:**
- `npm run test` runs Vitest across `apps/web` and `packages/db`
- `npm run test:e2e` boots the dev server with seeded test DB and runs Playwright
- One passing example of each: unit test, component test, e2e spec (landing page from INV-064)
- CI-ready: both commands exit non-zero on failure
- Service-layer fake providers switchable via env (e.g. `EMAIL_PROVIDER=fake`) documented
