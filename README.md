# Invitee — Wedding Invitation Management

Full-stack wedding management SaaS: guests, events, invitation studio, multi-channel sharing (WhatsApp / SMS / email), and RSVPs — with the marketing landing page as the acquisition entry point.

npm workspaces monorepo:

```
apps/web/      Next.js 15 App Router (Vercel)
packages/db/   Prisma schema, migrations, client
```

Plan & tickets: `.cursor/plans/invitee/00-overview.md` · `docs/TICKETS.md` · Agent rules: `AGENTS.md`

## Getting started

```bash
docker compose up -d        # Postgres 17: dev (5432) + disposable test (5433)
npm install
npm run db:migrate          # apply migrations to dev DB (packages/db/.env)
npm run dev                 # http://localhost:3000
```

`packages/db/.env` (not committed) needs:

```
DATABASE_URL="postgresql://invitee:invitee@localhost:5432/invitee_dev"
```

All required env vars are documented in `.env.example`.

## Testing

```bash
npm run lint && npm run test && npm run test:e2e
```

This is the per-ticket hard gate — see `docs/TESTING.md`. E2e needs `npx --workspace apps/web playwright install chromium` once. Schema/repository tests use the disposable test DB; after restarting it, re-apply migrations:

```bash
cd packages/db && DATABASE_URL=postgresql://invitee:invitee@localhost:5433/invitee_test npx prisma migrate deploy
```

## Deploy (Vercel)

The app deploys to Vercel — GitHub Pages is retired. `vercel.json` builds `apps/web` from the monorepo root. Set env vars from `.env.example` in the Vercel project (Production + Preview).

### Migration runbook

1. **Preview**: every PR gets a preview deploy; run `prisma migrate deploy` against the preview/branch database (Neon branch or staging DB) before merging.
2. **Production promote**: after merge, run `prisma migrate deploy` against the production `DATABASE_URL`, then promote the deployment.
3. **Rollback**: forward-fix only — write a new migration that reverts the change; never edit or delete an applied migration.
