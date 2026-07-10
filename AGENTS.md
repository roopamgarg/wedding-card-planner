# Agent Rules

npm workspaces monorepo. Production app: `apps/web` (Next.js 15 App Router on Vercel).

> Migration status: the repo starts as a flat Vite SPA; INV-064 creates `apps/web`. Until it lands, `npm run dev` runs Vite.

## Commands

- `npm run dev` — dev server (http://localhost:3000)
- `npm run build` — production build
- `npm run lint` — lint
- `npm run test` — Vitest unit/component/repository tests (INV-065)
- `npm run test:e2e` — Playwright e2e (INV-065)
- `npm run db:generate` — regenerate Prisma client
- `npm run db:migrate` — run migrations (dev)
- `npm run db:seed` — seed templates + demo data

## Architecture

MVC + mandatory service layer. See `.cursor/rules/invitee-architecture.mdc` and `invitee-mvc-layers.mdc`.

```
View → Action → Controller → Repository / Service → Prisma / SDK
```

Apply `.cursor/rules/ponytail.mdc` on every ticket — shortest diff that meets acceptance criteria.

## Folder structure

```
apps/web/app/           — route groups: (marketing), (auth), (app), (public)
apps/web/components/    — views, app shell, providers
apps/web/lib/           — controllers, repositories, services, validators, actions
apps/web/e2e/           — Playwright specs
packages/db/            — Prisma schema, migrations, client export
docs/TICKETS.md         — ticket status tracker
.cursor/plans/invitee/  — per-epic plan files (start at 00-overview.md)
```

## Adding a feature

1. Repository in `lib/models/repositories/`
2. Controller in `lib/controllers/`
3. Zod schema in `lib/validators/`
4. Thin server action in `lib/actions/`
5. View in `components/views/` + thin `page.tsx`

External SDKs (Resend, Better Auth) only in `lib/services/`.

## Testing gate (hard rule)

Every code ticket ships unit (Vitest) + e2e (Playwright) tests covering its acceptance criteria. `npm run lint && npm run test && npm run test:e2e` must be green — zero regressions — before a ticket is marked completed or the next ticket starts. Full protocol: `.cursor/plans/invitee/00-overview.md`.

## Design references

Product UI: `designs/stitch_digital_wedding_invitation_suite/` (`screen.png` + `code.html` per screen).
Tokens: `designs/.../heritage_modernity/DESIGN.md` → `lib/theme/antd-theme.ts`.
Open the matching design before building any UI ticket.

## Deploy

Vercel (not GitHub Pages). Env vars in `.env.example`. Run `prisma migrate deploy` on production.
