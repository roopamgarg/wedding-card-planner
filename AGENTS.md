# Agent Rules

npm workspaces monorepo. Production app: `apps/web` (Next.js 15 App Router on Vercel).

## Commands

- `npm run dev` — Next.js dev server (http://localhost:3000)
- `npm run build` — production build
- `npm run lint` — lint web app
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
packages/db/            — Prisma schema, migrations, client export
docs/TICKETS.md         — ticket status tracker
```

## Adding a feature

1. Repository in `lib/models/repositories/`
2. Controller in `lib/controllers/`
3. Zod schema in `lib/validators/`
4. Thin server action in `lib/actions/`
5. View in `components/views/` + thin `page.tsx`

External SDKs (Resend, Better Auth) only in `lib/services/`.

## Design references

Product UI: `designs/stitch_digital_wedding_invitation_suite/` (`screen.png` + `code.html`).
Tokens: `designs/.../heritage_modernity/DESIGN.md` → `lib/theme/antd-theme.ts`.

## Deploy

Vercel (not GitHub Pages). Env vars in `.env.example`. Run `prisma migrate deploy` on production.
