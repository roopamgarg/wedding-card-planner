# Epic 15: Automated WhatsApp via Cloud API (W11)

**Tickets:** INV-068–071 · **Wave:** W11 · **Blocked by:** Epic 9 (channels), Epic 10 (distribution) — both completed
**Shared context:** [00-overview.md](00-overview.md)

Replaces the manual `wa.me` deep-link handoff with backend-driven sends through **Meta's WhatsApp Business Cloud API** (official, ToS-compliant, serverless-friendly — plain HTTPS, no worker).

**Decision record (2026-07-11):** the unofficial device-link route (Baileys-style, truly the user's personal number) was rejected — it violates WhatsApp ToS and risks number bans. With Cloud API the sender number is registered on the WhatsApp Business Platform via **Embedded Signup**; it can no longer be used in the consumer WhatsApp app, so couples will typically dedicate a number. Surface this clearly in the linking UX.

**Platform constraints that shape these tickets:**
- Business-initiated messages **must use pre-approved message templates** (free-form is only allowed inside a 24h customer-service window) → the invite is a template with variables.
- Status webhooks (`sent` / `delivered` / `read`) map onto the existing delivery FSM (`read` → our `opened`).
- Requires a Meta developer app + business verification — CI/e2e run against a fake provider; the real round-trip is a documented manual checklist.

**Epic e2e journey spec:** extend `share.spec.ts` — link a (fake-provider) WhatsApp Business channel → send → no manual handoff step → simulated status webhook flips the board to Delivered/Opened.

---

## INV-068: WhatsApp Cloud API service
**Blocked by:** INV-039 (completed)
**Files:** `lib/services/whatsapp.service.ts`, `lib/services/errors.ts`, `.env.example`

Upgrade the service from link-builder-only to a Cloud API sender. Graph API import/fetch stays quarantined in this file.

- `sendTemplateMessage({ phoneNumberId, accessToken, to, template, variables })` → `POST graph.facebook.com/<ver>/{phoneNumberId}/messages`; returns the `wamid` (stored as `providerMessageId`)
- `WHATSAPP_PROVIDER=fake` in-memory outbox (mirror of the email fake) for tests/e2e; fake returns deterministic wamids
- Vendor errors → typed `WhatsAppDeliveryError` (rate limits, token expiry, unregistered recipient distinguished by code)
- Keep `buildInviteLink` — deep-link fallback remains for channels linked the old way
- Env: `META_APP_ID`, `META_APP_SECRET`, `META_GRAPH_VERSION`, `WHATSAPP_PROVIDER`

**Acceptance criteria:**
- Domain-shaped API; no Graph payload types leak to controllers
- Fake provider records sends; real provider maps template variables to Graph `components` correctly
- Token-expiry error is distinguishable (controllers will mark the channel unverified)

**Tests:** unit — payload mapping (mocked fetch), error normalization per failure code, fake outbox records; link-builder tests unchanged.

---

## INV-069: Embedded Signup channel linking
**Blocked by:** INV-068
**Files:** `packages/db/prisma/schema.prisma` (migration), `channel.repository.ts`, `channel.controller.ts`, `components/views/channels/ChannelCard.tsx`, `app/api/auth/whatsapp/callback/route.ts` (or server action)

Replace the WhatsApp card's phone+OTP flow with Meta **Embedded Signup**: popup → user creates/connects a WABA and registers the sender number → we exchange the returned code for a business token and store the connection.

- Schema: `LinkedChannel.providerData Json?` — `{ wabaId, phoneNumberId }` — and the access token **encrypted at rest** (`WA_TOKEN_SECRET`-derived key), never returned to the client; migration deployed to both DBs
- Channel card states: Not connected → Connecting (popup) → Connected (business number shown, Disconnect); connecting marks the channel `verified` (Meta verified number ownership — our OTP is redundant here)
- Copy must warn: "This number becomes a WhatsApp Business number and stops working in the WhatsApp app"
- Dev fallback: with `WHATSAPP_PROVIDER=fake`, a "Connect (dev)" button links a fake WABA so every downstream flow is drivable locally and in e2e
- Token expiry/revocation detection → channel flips to unverified with a re-connect prompt

**Acceptance criteria:**
- Connected channel stores wabaId/phoneNumberId + encrypted token; listVerified includes it
- Disconnect honors the existing last-verified-channel guard
- No Meta SDK/fetch outside `lib/services/`

**Tests:** unit — token encrypt/decrypt round-trip, controller link/unlink with providerData; integration — repository providerData round-trip; e2e — dev-fake connect flow through the card. Real Embedded Signup: manual checklist (Meta app, business verification).

---

## INV-070: Invite message template + registration runbook
**Blocked by:** INV-068
**Files:** `lib/services/whatsapp-templates.ts`, `docs/whatsapp-setup.md`

Business-initiated invites must be pre-approved templates.

- Define `invitee_wedding_invite` template: body "You're invited to {{1}}'s wedding! View your invitation: {{2}}" (+ optional header), locale set (en, en_IN at minimum)
- Map our `{couple}`/`{url}` message model → template variables `{{1}}`/`{{2}}`; custom free-text from the send modal becomes a template variable or is dropped with a UI note (templates can't carry arbitrary copy)
- `docs/whatsapp-setup.md` runbook: Meta app creation, Embedded Signup config, template submission + approval states, webhook subscription, test-number sandbox
- Template name/language configurable via env with sensible defaults

**Acceptance criteria:**
- Template definition lives in code (single source) and is referenced by the send path
- Runbook covers approval rejection/re-submission
- Send modal communicates the template constraint for WhatsApp Business channels

**Tests:** unit — variable mapping including URL as the last variable (Meta requirement: no URL-only variables at start), truncation rules.

---

## INV-071: Automated send path + status webhooks
**Blocked by:** INV-069, INV-070
**Files:** `delivery.controller.ts`, `app/api/webhooks/whatsapp/route.ts`, `components/views/share/SendInviteModal.tsx`, `DeliveryBoard`

- `sendInvites` for a Cloud-API-connected WHATSAPP channel: `queued` → service send → `sent` + `providerMessageId` (wamid), failures → `failed` (token expiry additionally unverifies the channel) — same shape as the email path; deep-link channels keep the manual `link_ready` handoff
- Webhook `GET` (hub.challenge verification with `WA_VERIFY_TOKEN`) + `POST` statuses: `sent`→sent (no-op), `delivered`→delivered, `read`→opened; `X-Hub-Signature-256` HMAC verification with `META_APP_SECRET`; idempotent via the existing `handleEmailEvent`-style handler generalized to `handleProviderEvent`; unknown wamids dead-lettered
- SendInviteModal: connected WhatsApp sends show the success state directly (no per-guest Open-chat/I-sent-it list); template-constraint note replaces the free-text hint
- Rate limiting: respect Graph 4xx throttling responses with per-send retry-once + backoff; surface partial failures in the send result

**Acceptance criteria:**
- No manual handoff for Cloud API sends; board progresses sent → delivered → opened from webhooks alone
- Webhook signature verified; bad signature → 401; challenge echo works
- Existing SMS + deep-link WhatsApp flows unchanged (regression-guarded by current e2e)

**Tests:** unit — send path status writes, webhook signature (valid/tampered), status mapping incl. out-of-order events; e2e — fake-provider send with simulated signed webhook POSTs flipping the board; golden-path spec stays green.

---

## INV-073: Replace dev-fake WhatsApp Business connect with real Embedded Signup — *W12*
**Blocked by:** INV-069 (completed)
**Files:** `components/views/channels/ChannelCard.tsx`, `components/views/channels/EmbeddedSignupButton.tsx` (new), `lib/services/auth.client.ts`-style client helper or inline SDK loader, `.env.example`, `docs/whatsapp-setup.md`

**The mock being removed:** the ChannelCard "Connect WhatsApp Business" button currently exchanges a hardcoded `dev-${Date.now()}` stub code. It only works because dev runs `WHATSAPP_PROVIDER=fake` — in production the stub would be sent to the real Graph token-exchange and fail. The server-side exchange path (`ChannelController.connectWhatsAppBusiness` → `whatsappService.exchangeSignupCode`) is already real; what's missing is the genuine client-side popup that produces a real code.

- Load the Facebook JS SDK (lazily, only on the channels settings page) and launch **Embedded Signup** via `FB.login` with the signup configuration: needs `NEXT_PUBLIC_META_APP_ID` and `NEXT_PUBLIC_WA_SIGNUP_CONFIG_ID` (public by nature — popup config, not secrets)
- On popup success, pass the returned `code` to the existing `connectWhatsAppBusiness` action (no server changes expected)
- Gating matrix:
  - `WHATSAPP_PROVIDER=fake` → keep the current one-click dev connect (labeled "Connect (dev)"), so local dev and every existing e2e stay drivable
  - real provider + env configured → real popup
  - real provider + env missing → button disabled with a tooltip pointing at `docs/whatsapp-setup.md` (never the stub)
- Handle popup outcomes: user closed (no-op), Meta error (inline error on the card), success toast unchanged
- Update the runbook's Embedded Signup section with the config-id creation step and the two `NEXT_PUBLIC_*` vars

**Acceptance criteria:**
- No code path can send a `dev-*` stub code to the real Graph API
- Production build with Meta env launches the real popup; without it the button is disabled with guidance
- Dev/e2e behavior unchanged under `WHATSAPP_PROVIDER=fake`
- FB SDK is not loaded on any page other than channel settings

**Tests:** component — gating matrix (fake → dev button, configured → popup launcher invoked (SDK mocked), unconfigured → disabled + tooltip), popup-closed and Meta-error paths; e2e — existing fake-provider journey unchanged; real popup remains on the manual checklist (requires a verified Meta app).

---

## INV-074: Remove SMS and Email sending channels — WhatsApp-only distribution — *W12*
**Blocked by:** INV-071 (completed)
**Files:** touches services, controllers, channel + share UI, webhook routes, schema, env, docs, and most channel/share test suites

**Product decision (2026-07-12):** distribution goes WhatsApp-only for now. SMS has no automated from-the-user's-number path (see the SMS options analysis) and Email is descoped with it. Removal is complete per the decision — git history preserves everything if either channel returns (a revived Twilio/DLT path would be a fresh ticket).

**Explicit scope guard:** "Email" = the email *sending channel*. Untouched: email/password + Google **authentication** (Better Auth), `Guest.email` as stored contact data, and paste-import email detection (still useful contact info; only sending through it goes away).

### Removal checklist
- **Services:** delete `sms.service.ts`; delete `email.service.ts` (+ `EmailDeliveryError`, fake outbox) — its only consumers are invite sends and EMAIL-channel OTP, both being removed; uninstall the `resend` package
- **Webhook:** delete `/api/webhooks/resend` route + the Svix-style `verifyWebhookSignature` (keep `verifyMetaSignature`); Resend cases drop out of `handleProviderEvent` callers
- **Channels:** settings page renders only the WhatsApp card (deep-link OTP + Business connect); `ChannelController.link/verify` lose the EMAIL branch (OTP delivery becomes dev-echo only until Twilio); last-verified-channel guard unchanged
- **Delivery:** `sendInvites` drops the email branch and `needsEmail` logic — eligibility is phone-only, skip reason only "no phone number"; `smsService.buildSmsLink` path removed (WA deep link remains); FSM statuses stay as-is (all still used by the two WhatsApp paths)
- **Share UI:** SendInviteModal channel step simplifies (WhatsApp variants only); DeliveryBoard channel filter removed or reduced
- **Schema:** migration narrows `ChannelType` to `WHATSAPP` (recreate enum + cast; delete non-WhatsApp `LinkedChannel`/`OtpChallenge` rows first — dev data only) and applies to both DBs. `Delivery.channel` historical rows: dev-only, delete alongside
- **Env/docs:** strip `RESEND_*`, `EMAIL_PROVIDER`, `EMAIL_FROM` from `.env.example`, `.env.local`, README, TESTING.md (fake-provider convention now cites WhatsApp only); update `docs/wireframes/channels.md` note; INV-038 stays cancelled
- **Tests:** delete/rewrite email+SMS unit suites (services, channel EMAIL branches, delivery email path); migrate e2e helpers off SMS — channel/OTP journeys move to the WhatsApp deep-link card, share journey to WA; golden path + a11y specs re-verified

**Acceptance criteria:**
- `grep -ri "resend\|sms" apps/web/lib apps/web/components apps/web/app` returns no sending-channel hits (auth/Better Auth internals excluded)
- Settings page shows exactly one channel card; share flow offers only WhatsApp sends
- Auth flows (email/password, Google) fully intact — regression-guarded by existing auth e2e
- Full gate green with the rewritten suites; no orphaned FSM states or dead env vars

**Tests:** the rewritten channel/share/golden-path e2e ARE the proof; plus a unit assertion that `ChannelType` accepts only `WHATSAPP` post-migration.
