---
name: Invitee Full App
overview: Transform the static Invitee marketing site into a full-stack wedding management SaaS on Vercel with Postgres (Prisma), covering auth through RSVP/distribution — while preserving the landing page as the acquisition entry point.
todos:
  - id: inv-001
    content: "INV-001: Create invitee-architecture.mdc (always-apply Cursor rule)"
    status: completed
  - id: inv-002
    content: "INV-002: Create invitee-mvc-layers.mdc (glob-scoped MVC + service rules)"
    status: completed
  - id: inv-003
    content: "INV-003: Update AGENTS.md with architecture summary and feature checklist"
    status: completed
  - id: inv-004
    content: "INV-004: Create docs/TICKETS.md tracker (skip duplicate CODING_STANDARDS.md)"
    status: completed
  - id: inv-005
    content: "INV-005: Create packages/db workspace with Prisma client export"
    status: completed
  - id: inv-006
    content: "INV-006: Define Prisma schema (all domain models) + initial migration"
    status: completed
  - id: inv-007
    content: "INV-007: Remove static export; add Vercel config and retire GitHub Pages workflow"
    status: completed
  - id: inv-008
    content: "INV-008: Add .env.example and document required environment variables"
    status: completed
  - id: inv-009
    content: "INV-009: CANCELLED — no empty MVC scaffold; folders created with first file"
    status: cancelled
  - id: inv-010
    content: "INV-010: CANCELLED — service types live in service files (INV-037/039)"
    status: cancelled
  - id: inv-011
    content: "INV-011: Implement AuthService + Better Auth provider"
    status: completed
  - id: inv-012
    content: "INV-012: Wire Better Auth API route and auth middleware"
    status: completed
  - id: inv-013
    content: "INV-013: Add DomainError types, requireSession, requireWeddingAccess helpers"
    status: completed
  - id: inv-014
    content: "INV-014: Implement activity.repository and shared controller patterns"
    status: completed
  - id: inv-015
    content: "INV-015: Update brand design tokens (colors, Playfair, Inter, gold accent)"
    status: completed
  - id: inv-016
    content: "INV-016: Install Ant Design, configure Invitee theme, and set up App Router registry"
    status: completed
  - id: inv-017
    content: "INV-017: Build app shell (Sidebar, Topbar) and w/[slug] layout"
    status: completed
  - id: inv-018
    content: "INV-018: Create route groups (marketing, auth, app, public)"
    status: completed
  - id: inv-019
    content: "INV-019: Update Navbar CTAs (Get Started, Log in)"
    status: completed
  - id: inv-020
    content: "INV-020: Update Hero CTAs and move landing to (marketing) group"
    status: completed
  - id: inv-021
    content: "INV-021: Build login page (view + AuthService via server action)"
    status: completed
  - id: inv-022
    content: "INV-022: Extend AuthForm for signup mode (same layout as login)"
    status: completed
  - id: inv-023
    content: "INV-023: Wedding repository, DTOs, and Zod validators"
    status: completed
  - id: inv-024
    content: "INV-024: WeddingController.create with default events and guest circles"
    status: completed
  - id: inv-025
    content: "INV-025: Onboarding 3-step wizard views (couple, events, theme)"
    status: completed
  - id: inv-026
    content: "INV-026: Onboarding server actions and post-create redirect"
    status: completed
  - id: inv-027
    content: "INV-027: Event repository, controller, validators, and server actions"
    status: completed
  - id: inv-028
    content: "INV-028: Events page UI (CRUD, active toggle, sort via buttons)"
    status: completed
  - id: inv-029
    content: "INV-029: Guest circle repository, controller, and management UI"
    status: completed
  - id: inv-030
    content: "INV-030: Guest repository, controller, list UI (search, filter; CSV deferred)"
    status: completed
  - id: inv-031
    content: "INV-031: Guest×event access matrix UI and toggleEventAccess action"
    status: completed
  - id: inv-032
    content: "INV-032: Seed invitation templates and template.repository"
    status: completed
  - id: inv-033
    content: "INV-033: Studio template gallery page"
    status: completed
  - id: inv-034
    content: "INV-034: Invitation repository, controller, and contentJson schema"
    status: completed
  - id: inv-035
    content: "INV-035: Generic InviteCard renderer (contentJson + template configJson)"
    status: completed
  - id: inv-036
    content: "INV-036: Personalization editor (split pane preview + form)"
    status: completed
  - id: inv-037
    content: "INV-037: EmailService + Resend provider"
    status: completed
  - id: inv-038
    content: "INV-038: DEFERRED post-MVP — Twilio SMS (MVP uses sms:/wa.me deep links)"
    status: cancelled
  - id: inv-039
    content: "INV-039: WhatsApp deep-link service + sms link builder (no Twilio)"
    status: completed
  - id: inv-040
    content: "INV-040: Channel repository, controller, and settings page UI"
    status: completed
  - id: inv-041
    content: "INV-041: Channel OTP verification flow (link + verify)"
    status: completed
  - id: inv-042
    content: "INV-042: Share hub empty state gate (no channels linked)"
    status: completed
  - id: inv-043
    content: "INV-043: Delivery repository, controller, and sendInvites logic"
    status: completed
  - id: inv-044
    content: "INV-044: SendInviteModal with channel picker and message preview"
    status: completed
  - id: inv-045
    content: "INV-045: Delivery status board (sent, delivered, opened)"
    status: completed
  - id: inv-046
    content: "INV-046: Public invite page /i/[token] with open tracking"
    status: completed
  - id: inv-047
    content: "INV-047: Public RSVP page /rsvp/[token]"
    status: completed
  - id: inv-048
    content: "INV-048: RSVP repository, controller, and admin RSVP dashboard"
    status: completed
  - id: inv-049
    content: "INV-049: Todo repository, controller, and dashboard CRUD widgets"
    status: completed
  - id: inv-050
    content: "INV-050: Dashboard command center (countdown, stats, activity feed)"
    status: completed
  - id: inv-051
    content: "INV-051: DeliveryJob FSM + Resend webhook + WA/SMS user-confirmed-sent states"
    status: completed
  - id: inv-052
    content: "INV-052: Global async UI states (loading skeletons, errors, retry) for all data screens"
    status: completed
  - id: inv-053
    content: "INV-053: Channel linking UX wireframes + settings UI (no design yet)"
    status: completed
  - id: inv-054
    content: "INV-054: External send handoff return path (wa.me/sms → mark sent → delivery sync)"
    status: completed
  - id: inv-055
    content: "INV-055: Landing→app brand continuity on first authenticated screen"
    status: completed
  - id: inv-056
    content: "INV-056: Public invite + RSVP wireframes (extend customize_invitation / responses_dashboard)"
    status: completed
  - id: inv-057
    content: "INV-057: Mobile access matrix layout + bulk select helpers"
    status: completed
  - id: inv-058
    content: "INV-058: A11y baseline (contrast, focus, OTP labels, matrix keyboard nav)"
    status: completed
  - id: inv-059
    content: "INV-059: First-run wayfinding (progressive nav until first send)"
    status: completed
  - id: inv-060
    content: "INV-060: Paste-from-clipboard guest entry (CSV import substitute)"
    status: completed
  - id: inv-061
    content: "INV-061: Post-send recovery (resend one, edit message, cancel pending delivery)"
    status: completed
  - id: inv-062
    content: "INV-062: Usability validation plan (3 couples + 3 guests; P0 blocks W9)"
    status: completed
  - id: inv-063
    content: "INV-063: Onboarding edge cases (validation, duplicate name, defer events, co-planner CTA)"
    status: completed
  - id: inv-064
    content: "INV-064: Migrate Vite SPA to Next.js 15 apps/web monorepo layout"
    status: completed
  - id: inv-065
    content: "INV-065: Test infrastructure — Vitest unit + Playwright e2e + per-ticket test gate"
    status: completed
  - id: inv-066
    content: "INV-066: Google OAuth backend — Better Auth social provider + env plumbing"
    status: completed
  - id: inv-067
    content: "INV-067: Continue-with-Google button on AuthForm (login + signup)"
    status: completed
  - id: inv-068
    content: "INV-068: WhatsApp Cloud API service (Graph send, fake provider, errors)"
    status: completed
  - id: inv-069
    content: "INV-069: WhatsApp Embedded Signup channel linking (WABA + token storage)"
    status: completed
  - id: inv-070
    content: "INV-070: Invite message template definition + registration runbook"
    status: completed
  - id: inv-071
    content: "INV-071: Automated WhatsApp send path + status webhooks (FSM wiring)"
    status: completed
  - id: inv-072
    content: "INV-072: My Weddings home — post-login wedding cards + routing"
    status: completed
  - id: inv-073
    content: "INV-073: Replace dev-fake WhatsApp Business connect with real Embedded Signup popup"
    status: pending
  - id: inv-074
    content: "INV-074: Remove SMS and Email sending channels — WhatsApp-only distribution"
    status: pending
isProject: false
---

# Invitee: Landing Page to Full Product App

**This file is the ticket-status tracker (frontmatter todos above).** Plan content is split per epic under [`invitee/`](invitee/) — start with the overview:

- [Overview — architecture, stack, design references, Testing Protocol, waves](invitee/00-overview.md)

| Epic | Plan file | Tickets |
|------|-----------|---------|
| 0 — Coding Rules & Standards | [invitee/epic-00-coding-rules.md](invitee/epic-00-coding-rules.md) | INV-001–004 |
| 14 — Platform Cutover & Test Infra | [invitee/epic-14-platform-test-infra.md](invitee/epic-14-platform-test-infra.md) | INV-064–065 |
| 1 — Foundation & Infrastructure | [invitee/epic-01-foundation.md](invitee/epic-01-foundation.md) | INV-005–014 |
| 2 — Design System & App Shell | [invitee/epic-02-design-system-app-shell.md](invitee/epic-02-design-system-app-shell.md) | INV-015–018 |
| 3 — Landing Bridge & Auth UI | [invitee/epic-03-landing-auth-ui.md](invitee/epic-03-landing-auth-ui.md) | INV-019–022 |
| 4 — Onboarding | [invitee/epic-04-onboarding.md](invitee/epic-04-onboarding.md) | INV-023–026 |
| 5 — Events | [invitee/epic-05-events.md](invitee/epic-05-events.md) | INV-027–028 |
| 6 — Guests & Access Matrix | [invitee/epic-06-guests-access-matrix.md](invitee/epic-06-guests-access-matrix.md) | INV-029–031 |
| 7 — Invitation Studio | [invitee/epic-07-invitation-studio.md](invitee/epic-07-invitation-studio.md) | INV-032–036 |
| 8 — Service Layer | [invitee/epic-08-service-layer.md](invitee/epic-08-service-layer.md) | INV-037, 039 |
| 9 — Channel Linking | [invitee/epic-09-channel-linking.md](invitee/epic-09-channel-linking.md) | INV-040–042 |
| 10 — Distribution | [invitee/epic-10-distribution.md](invitee/epic-10-distribution.md) | INV-043–045 |
| 11 — Public Pages & RSVP | [invitee/epic-11-public-rsvp.md](invitee/epic-11-public-rsvp.md) | INV-046–048 |
| 12 — Command Center | [invitee/epic-12-command-center.md](invitee/epic-12-command-center.md) | INV-049–050 |
| 13 — Review Revisions | [invitee/epic-13-review-revisions.md](invitee/epic-13-review-revisions.md) | INV-051–063 |
| 15 — WhatsApp Cloud API (W11) | [invitee/epic-15-whatsapp-cloud-api.md](invitee/epic-15-whatsapp-cloud-api.md) | INV-068–071 |

**Rules for agents (summary — full protocol in the overview):**

- Work tickets in dependency order (**Blocked by** on each ticket)
- **Testing Protocol is a hard gate:** every code ticket ships unit (Vitest) + e2e (Playwright) tests; `npm run lint && npm run test && npm run test:e2e` must be green — zero regressions — before marking `completed` or starting the next ticket
- Update status here (frontmatter todos) **and** in `docs/TICKETS.md`: `pending` → `in_progress` → `completed` / `cancelled`
- One ticket `in_progress` per agent; split oversized tickets into new tickets in both trackers

The pre-split monolithic plan is preserved in git history (`3a9c06e` and earlier).
