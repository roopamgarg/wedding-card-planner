# Invitee Ticket Tracker

Mirrors `.cursor/plans/invitee_full_app_cfbdf566.plan.md` frontmatter. Epic detail: `.cursor/plans/invitee/`.

**Protocol:** work in dependency order (Blocked by) · one ticket in progress per agent · update status here **and** in the plan frontmatter · Testing gate: `npm run lint && npm run test && npm run test:e2e` green (zero regressions) before `completed` or starting the next ticket · docs tickets (INV-004, 053, 056, 062) gate on artifact review instead.

| ID | Title | Wave | Blocked by | Status |
|----|-------|------|-----------|--------|
| INV-001 | invitee-architecture.mdc (always-apply rule) | W1 | — | completed |
| INV-002 | invitee-mvc-layers.mdc (glob-scoped rule) | W1 | 001 | completed |
| INV-003 | Update AGENTS.md | W1 | 001 | completed |
| INV-004 | docs/TICKETS.md tracker | W1 | 003 | completed |
| INV-064 | Migrate Vite SPA → Next.js 15 apps/web | W1 | 004 | completed |
| INV-065 | Test infra: Vitest + Playwright + gate | W1 | 064 | completed |
| INV-005 | packages/db workspace | W1 | 004, 064 | completed |
| INV-006 | Prisma schema + initial migration | W1 | 005 | completed |
| INV-007 | Vercel config; retire GitHub Pages | W1 | 005 | completed |
| INV-008 | .env.example | W1 | 007 | completed |
| INV-009 | ~~Empty MVC scaffold~~ | — | — | cancelled |
| INV-010 | ~~Service interfaces~~ | — | — | cancelled |
| INV-011 | AuthService (Better Auth) | W2 | 006 | completed |
| INV-012 | Auth API route + middleware | W2 | 011 | completed |
| INV-013 | DomainError + requireSession/requireWeddingAccess | W2 | 004 | completed |
| INV-014 | activity.repository | W2 | 006 | completed |
| INV-015 | Brand design tokens | W2 | 004 | completed |
| INV-016 | Ant Design + Invitee theme | W2 | 015 | completed |
| INV-017 | App shell (Sidebar, Topbar, w/[slug] layout) | W2 | 016, 018 | completed |
| INV-018 | Route groups | W2 | 007 | completed |
| INV-055 | Landing→app brand continuity | W2 | 015, 016 | completed |
| INV-019 | Navbar CTAs | W3 | 018 | completed |
| INV-020 | Hero CTAs + landing in (marketing) | W3 | 019 | completed |
| INV-021 | Login page | W3 | 012, 016, 018 | completed |
| INV-022 | Signup page (AuthForm mode) | W3 | 021 | completed |
| INV-023 | Wedding repository + validators | W3 | 006 | completed |
| INV-024 | WeddingController.create | W3 | 023, 013, 014 | completed |
| INV-025 | Onboarding wizard views | W3 | 016, 018 | completed |
| INV-026 | Onboarding actions + redirect | W3 | 024, 025 | completed |
| INV-052 | AsyncBoundary (global async states) | W3 | 016 | completed |
| INV-027 | Event backend | W4 | 024 | completed |
| INV-028 | Events page UI | W4 | 027, 017 | completed |
| INV-029 | Guest circles backend + UI | W4 | 024 | completed |
| INV-030 | Guest list backend + UI | W4 | 029 | completed |
| INV-031 | Access matrix UI + toggle | W4 | 027, 030 | completed |
| INV-057 | Mobile access matrix | W4 | 031 | completed |
| INV-060 | Paste-from-clipboard guest entry | W4 | 030 | completed |
| INV-032 | Seed templates + repository | W5 | 006 | completed |
| INV-033 | Studio template gallery | W5 | 032, 017 | completed |
| INV-034 | Invitation repository/controller/schema | W5 | 032 | completed |
| INV-035 | Generic InviteCard renderer | W5 | 034 | completed |
| INV-036 | Personalization editor | W5 | 035, 033 | completed |
| INV-037 | EmailService (Resend) | W6 | 004 | completed |
| INV-038 | ~~Twilio SMS~~ (deferred post-MVP) | — | — | cancelled |
| INV-039 | WhatsApp + SMS link services | W6 | 037 | completed |
| INV-053 | Channel linking wireframes (gate 040/041) | W6 | 016 | completed |
| INV-040 | Channel repo/controller/settings UI | W6 | 039, 017, 053 | completed |
| INV-041 | Channel OTP verification | W6 | 040 | completed |
| INV-054 | External send handoff ("I sent it") | W6/7 | 039, 044 | completed |
| INV-042 | Share hub empty state gate | W6 | 040, 017 | completed |
| INV-056 | Public page wireframes (gate 046/047) | W7 | 004 | completed |
| INV-043 | Delivery backend (sendInvites) | W7 | 034, 030, 039, 040 | completed |
| INV-044 | SendInviteModal + channel picker | W7 | 042, 043 | completed |
| INV-051 | Delivery FSM + Resend webhook | W7 | 043 | completed |
| INV-045 | Delivery status board | W7 | 043, 044, 051 | completed |
| INV-046 | Public invite page /i/[token] | W8 | 035, 043, 056 | completed |
| INV-047 | Public RSVP page /rsvp/[token] | W8 | 046, 056 | completed |
| INV-048 | RSVP admin dashboard | W8 | 047 | completed |
| INV-058 | A11y baseline | W8 | 016 | completed |
| INV-061 | Post-send recovery | W8 | 044, 051 | completed |
| INV-062 | Usability validation (P0 blocks W9) | W8 | 056, 053 | completed |
| INV-049 | Todo backend + widgets | W9 | 024, 014 | completed |
| INV-050 | Dashboard command center | W9 | 049, 045, 048, 017 | completed |
| INV-059 | First-run wayfinding | W9 | 017, 042 | completed |
| INV-063 | Onboarding edge cases | W9 | 025, 026 | completed |
| INV-066 | Google OAuth backend (Better Auth social provider) | W10 | 011 | completed |
| INV-067 | Continue-with-Google button on AuthForm | W10 | 066 | completed |
| INV-068 | WhatsApp Cloud API service (Graph send, fake provider) | W11 | 039 | completed |
| INV-069 | WhatsApp Embedded Signup linking (WABA, encrypted token) | W11 | 068 | completed |
| INV-070 | Invite message template + registration runbook | W11 | 068 | completed |
| INV-071 | Automated WA send path + status webhooks | W11 | 069, 070 | completed |
| INV-072 | My Weddings home (post-login cards + routing) | W10 | 021, 023 | completed |
| INV-073 | Real Embedded Signup popup (remove dev-fake WA connect) | W12 | 069 | pending |
| INV-074 | Remove SMS + Email sending channels (WhatsApp-only) | W12 | 071 | pending |

**W10 (post-MVP de-deferred):** Google OAuth — the login design already shows "Continue with Google"; detail in `.cursor/plans/invitee/epic-03-landing-auth-ui.md`. Note: full Google consent flow can't run in CI — e2e covers button + redirect initiation; the round-trip is a documented manual check.

**W11 — Automated WhatsApp (Cloud API):** replaces the manual wa.me handoff with backend sends via Meta's official WhatsApp Business Cloud API (decision 2026-07-11: unofficial device-linking rejected — ToS/ban risk). Caveat surfaced in UX: the sender number becomes a Business Platform number. Detail: `.cursor/plans/invitee/epic-15-whatsapp-cloud-api.md`.

**Cancelled reasons:** INV-009 no empty scaffolds (folders created with first file) · INV-010 service types live in service files · INV-038 MVP uses `sms:`/`wa.me` deep links, Twilio post-MVP.
