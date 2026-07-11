# Epic 3: Landing Bridge & Auth UI

**Tickets:** INV-019–022 · **Wave:** W3 · **Blocked by:** Epic 1, Epic 2
**Shared context:** [00-overview.md](00-overview.md)

**Epic e2e journey spec:** `e2e/auth.spec.ts` — signup → redirected to onboarding → logout → login → back in.

---

## INV-019: Update Navbar CTAs
**Blocked by:** INV-018
**Files:** `components/Navbar.tsx` (ported from `src/components/Navbar.tsx` in INV-064)

Replace Calendly-primary CTA with "Get Started" → `/signup`. Add "Log in" → `/login`.

**Acceptance criteria:**
- Desktop and mobile nav updated
- "Get a quote" demoted to secondary/footer

**Tests:** component — CTA hrefs; e2e — landing "Get Started" navigates to `/signup`.

---

## INV-020: Update Hero CTAs and move landing page
**Blocked by:** INV-019
**Files:** `components/Hero.tsx`, `app/(marketing)/page.tsx`

Primary CTA → `/signup`. Landing lives in `(marketing)` route group.

**Acceptance criteria:**
- `/` still renders landing page
- No broken section anchors

**Tests:** e2e — `/` sections render, anchor scroll works, hero CTA → `/signup`.

---

## INV-021: Build login page
**Blocked by:** INV-012, INV-016, INV-018
**Files:** `app/(auth)/login/page.tsx`, `components/views/auth/LoginForm.tsx`, `lib/actions/auth.ts`
**Design reference:** `designs/.../invitee_login_editorial_split_variant/` — split-screen editorial layout, burgundy panel, Playfair heading

Form calls `authService.signIn()` via thin server action.

**Acceptance criteria:**
- Successful login redirects to `/onboarding` or last wedding dashboard
- Errors displayed inline
- No Better Auth import outside `auth.service.ts`

**Tests:** component — form validation, error rendering; e2e — bad credentials show inline error, good credentials redirect.

---

## INV-022: Build signup page
**Blocked by:** INV-021
**Files:** `app/(auth)/signup/page.tsx`, `components/views/auth/SignupForm.tsx`
**Design reference:** same split layout as login, signup copy

One `AuthForm` component with `mode: login | signup` (ponytail — half the UI code).

**Acceptance criteria:**
- Same visual style as login
- Validates input with Zod
- Redirects to `/onboarding` on success

**Tests:** unit — signup Zod schema accept/reject; e2e — signup happy path lands on onboarding (journey spec).

---

## INV-066: Google OAuth backend — *W10 (post-MVP de-deferred)*
**Blocked by:** INV-011 (completed)
**Files:** `lib/services/auth.service.ts`, `.env.example`, `README.md`

Enable Better Auth's Google social provider. The existing `Account` table (Better Auth core, INV-006) already stores OAuth accounts — no migration needed. The catch-all `/api/auth/[...all]` route already serves the OAuth callback.

- Configure `socialProviders.google` with `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` (read only inside the service, per service-layer rules); provider registered conditionally so local dev without credentials keeps working
- Add a client-safe helper (e.g. `lib/services/auth.client.ts`) exporting `signInWithGoogle(callbackURL)` via Better Auth's client — keeps the better-auth import quarantined in `lib/services/`
- Document env vars in `.env.example` + README (Google Cloud Console setup: authorized origin + `/api/auth/callback/google` redirect URI)

**Acceptance criteria:**
- With env vars set, `GET /api/auth/sign-in/social` for google issues a redirect to `accounts.google.com`
- Without env vars, email/password auth is unaffected and the app boots cleanly
- New users created via Google land with a valid session and redirect like email signups (onboarding / redirect target)
- No better-auth import outside `lib/services/`

**Tests:** unit — service exposes google config when env present, absent otherwise; client helper delegates with the right callbackURL. e2e — see INV-067 (full Google round-trip is manual: real credentials can't run in CI; document the manual check in the ticket).

---

## INV-067: "Continue with Google" button on AuthForm — *W10*
**Blocked by:** INV-066
**Files:** `components/views/auth/AuthForm.tsx`
**Design reference:** `invitee_login_editorial_split_variant/` — the design already shows "Continue with Google" above the email form

- Button on both login and signup modes, styled per the design (outlined, google mark, above the email fields with an "or" divider)
- Click calls `signInWithGoogle` with the safe redirect target (same open-redirect guard as email: default `/onboarding`)
- Hidden (or disabled with tooltip) when the server reports Google is not configured — pages pass a `googleEnabled` flag from the service

**Acceptance criteria:**
- Button renders on `/login` and `/signup` when Google is configured; absent when not
- Clicking initiates the OAuth redirect (e2e asserts navigation toward `/api/auth/…` → `accounts.google.com` without completing it)
- Keyboard/a11y: real button, focus ring, axe scan stays clean

**Tests:** component — renders per `googleEnabled`, click fires the client helper with the callback URL; e2e — button visibility + redirect initiation with dummy env credentials (full consent flow manual).
