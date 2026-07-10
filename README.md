# Invitee — Wedding Invitation Management

Full-stack wedding management SaaS: landing page, auth, onboarding, events, guests, invitation studio, multi-channel distribution, public RSVP, and dashboard.

## Structure

```
apps/web/          Next.js 15 App Router (Vercel)
packages/db/       Prisma + PostgreSQL
docs/              Tickets, wireframes, usability plan
```

## Getting Started

```bash
cp .env.example .env
# Set DATABASE_URL, BETTER_AUTH_SECRET (32+ chars), BETTER_AUTH_URL
# apps/web/.env symlinks to root .env — restart `npm run dev` after changes

npm install
npm run db:generate
npm run db:migrate    # requires Postgres
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Next.js dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run db:generate` | Regenerate Prisma client |
| `npm run db:migrate` | Run migrations (dev) |
| `npm run db:migrate:deploy` | Deploy migrations (prod) |
| `npm run db:seed` | Seed invitation templates |

## Architecture

MVC + service layer. See `AGENTS.md` and `.cursor/rules/invitee-architecture.mdc`.

## Deploy (Vercel)

1. Connect repo to Vercel; root directory `apps/web`
2. Set env vars from `.env.example`
3. Run `npm run db:migrate:deploy` on production database before first deploy
4. Preview: auto-migrate on preview DB; prod: promote after smoke pass

GitHub Pages workflow is disabled — use Vercel.

## Route map

| Route | Purpose |
|-------|---------|
| `/` | Marketing landing |
| `/login`, `/signup` | Auth |
| `/onboarding` | Wedding setup wizard |
| `/w/[slug]/dashboard` | Command center |
| `/w/[slug]/events` | Events CRUD |
| `/w/[slug]/guests` | Guests + access matrix |
| `/w/[slug]/studio` | Invitation gallery |
| `/w/[slug]/share` | Send invitations |
| `/w/[slug]/rsvp` | RSVP admin |
| `/w/[slug]/settings/channels` | Channel linking |
| `/i/[token]` | Public invite |
| `/rsvp/[token]` | Guest RSVP |
