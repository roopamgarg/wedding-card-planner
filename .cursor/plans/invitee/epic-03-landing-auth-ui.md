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
