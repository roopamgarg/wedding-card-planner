# Testing

Per-ticket hard gate (full protocol: `.cursor/plans/invitee/00-overview.md`):

```
npm run lint && npm run test && npm run test:e2e
```

All three must pass — zero regressions — before a ticket is marked completed or the next ticket starts.

## Stack

| Kind | Tool | Where | Command |
|------|------|-------|---------|
| Unit / component | Vitest + React Testing Library (jsdom) | `*.test.ts(x)` colocated with source | `npm run test` |
| Repository integration | Vitest against disposable test Postgres | `packages/db` + repository specs (from INV-005/006) | `npm run test` |
| E2e | Playwright (chromium) | `apps/web/e2e/*.spec.ts` | `npm run test:e2e` |

`npm run test` runs every workspace's Vitest suite (`--workspaces --if-present`), so `packages/db` joins automatically when it lands. Playwright boots the dev server itself (port 3000, reused if already running).

One-time setup: `npx --workspace apps/web playwright install chromium`.

## Conventions

- Every acceptance criterion maps to ≥1 test.
- Controllers/services are unit-tested with mocked repositories/SDKs; repositories run against the test database; views are tested with RTL and mocked server actions.
- External SDKs are stubbed at the service layer via env flags (e.g. `EMAIL_PROVIDER=fake`) for e2e runs — services read the flag, controllers never know.
- Test database: disposable Postgres (Docker) — wiring arrives with INV-005/006 and is documented here when it lands.
