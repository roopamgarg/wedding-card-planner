# Epic 2: Design System & App Shell

**Tickets:** INV-015–018 · **Wave:** W2 · **Blocked by:** Epic 1
**Shared context:** [00-overview.md](00-overview.md)
**Design source of truth:** `designs/stitch_digital_wedding_invitation_suite/heritage_modernity/DESIGN.md`

---

## INV-015: Update brand design tokens
**Blocked by:** INV-004
**Files:** global CSS + font loading (currently `src/index.css` + `index.html`; `apps/web/app/globals.css` + `layout.tsx` post-INV-064), `lib/theme/antd-theme.ts`
**Design reference:** `heritage_modernity/DESIGN.md`

| Token | Current | Target |
|-------|---------|--------|
| Primary | `#5B112B` | `#800020` (Deep Burgundy) |
| Surface | `#FCF9F3` | `#fbf9f5` (Cream) |
| Serif | Cormorant Garamond | **Playfair Display** |
| Sans | Poppins | **Inter** or Public Sans |
| Accent | — | Gold (`#C9A227`) for CTAs/badges |

**Acceptance criteria:**
- CSS variables updated
- Google Fonts loaded for Playfair + Inter
- Marketing pages still render correctly

**Tests:** e2e — landing page spec still green (visual parity); unit — theme token module exports expected values.

---

## INV-016: Install Ant Design and configure Invitee theme
**Blocked by:** INV-015
**Files:** `package.json`, `components/providers/AntdProvider.tsx`, `lib/theme/antd-theme.ts`, `app/(app)/layout.tsx`
**Design reference:** `heritage_modernity/DESIGN.md` — map color/typography/radius tokens to antd `ConfigProvider`

Install `antd` + `@ant-design/nextjs-registry`. `AntdProvider` wraps `(app)` and `(auth)` route groups.

| antd token | Value |
|------------|-------|
| `colorPrimary` | `#800020` |
| `colorBgContainer` | `#fbf9f5` |
| `colorWarning` | `#C9A227` |
| `fontFamily` | Inter, sans-serif |
| `borderRadius` | 12 |

**Acceptance criteria:**
- Burgundy/cream/gold/Inter theme applied
- SSR works via `AntdRegistry` (no hydration style flash)
- Marketing `(marketing)` routes do NOT load antd CSS
- No business logic in provider components

**Tests:** component — provider renders children with ConfigProvider tokens; e2e — an antd-styled page shows themed primary color.

Key antd components across the app: `Form`/`Input`/`DatePicker`/`Steps` (auth, onboarding) · `Table`/`Modal`/`Switch` (events, guests) · `Table`+`Checkbox` (matrix) · `Card`/`Tabs`/`ColorPicker` (studio) · `Modal`/`Radio`/`Empty`/`Tag` (share) · `Card`/`Statistic`/`Timeline`/`List` (dashboard).

---

## INV-017: Build app shell layout
**Blocked by:** INV-016, INV-018
**Files:** `components/app/Sidebar.tsx`, `Topbar.tsx`, `app/(app)/w/[slug]/layout.tsx`

Sidebar nav: Dashboard, Events, Guests, Studio, Share, RSVP, Settings. Card-based layout.

**Acceptance criteria:**
- Active route highlighted
- Responsive collapse on mobile
- Wedding slug shown in header

**Tests:** component — sidebar renders links, active state; e2e — navigating between shell pages highlights the active item.

---

## INV-018: Create route groups
**Blocked by:** INV-007
**Files:** `app/(marketing)/`, `app/(auth)/`, `app/(app)/`, `app/(public)/`

Scaffold route groups with placeholder layouts.

```
apps/web/app/
  (marketing)/page.tsx          # existing landing
  (marketing)/layout.tsx        # Navbar + Footer
  (auth)/login/page.tsx
  (auth)/signup/page.tsx
  (app)/onboarding/page.tsx
  (app)/w/[slug]/layout.tsx     # App shell
  (app)/w/[slug]/dashboard/page.tsx
  (public)/i/[token]/page.tsx
  (public)/rsvp/[token]/page.tsx
```

**Acceptance criteria:**
- Four route groups exist with layouts
- Marketing layout keeps Navbar + Footer

**Tests:** e2e — `/` renders marketing layout; placeholder app/auth/public routes respond.
