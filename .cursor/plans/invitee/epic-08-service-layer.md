# Epic 8: Service Layer Implementations

**Tickets:** INV-037, INV-039 (038 deferred) · **Wave:** W6 · **Blocked by:** Epic 1
**Shared context:** [00-overview.md](00-overview.md)

**Hard rule: never import a third-party SDK outside `lib/services/`.** One file per vendor, SDK import only in that file (ponytail — no interface/provider split until a second provider exists).

```
lib/services/
  email.service.ts          # sendInvite(), sendVerification() — Resend import only here
  sms.service.ts            # buildSmsLink() — no Twilio in MVP
  whatsapp.service.ts       # buildInviteLink() — wa.me URL builder
  auth.service.ts           # Better Auth import only here (INV-011, Epic 1)
  index.ts                  # barrel export for controllers
```

Service rules: domain-shaped API (app DTOs, not vendor payloads) · vendor errors → typed `ServiceError` · env vars read only inside the service · no DB access · only controllers call services.

Controller example — never touches Resend:

```typescript
const result = await emailService.sendInvite({
  to: guest.email,
  replyTo: linkedChannel.value,
  inviteUrl: `${baseUrl}/i/${token}`,
  coupleNames: wedding.partnerNames,
});
```

---

## INV-037: EmailService + Resend
**Blocked by:** INV-004
**Files:** `lib/services/email.service.ts`

`sendInvite()`, `sendVerification()`. Resend imported **only** in this file. Fake provider via `EMAIL_PROVIDER=fake` for tests (INV-065).

**Tests:** unit — DTO → Resend payload mapping (mocked SDK), reply-to set from linked channel, Resend error → `EmailDeliveryError`; fake provider records sends for e2e assertions.

---

## INV-038: ~~Twilio SMS~~ **DEFERRED post-MVP**
MVP uses `sms:` and `wa.me` deep links only.

---

## INV-039: WhatsApp + SMS link services
**Blocked by:** INV-037
**Files:** `lib/services/whatsapp.service.ts`, `lib/services/sms.service.ts`

`buildInviteLink()` (wa.me), `buildSmsLink()` (`sms:` URI). OTP orchestration inline in `channel.controller.ts` (no separate OtpService — ponytail).

**Tests:** unit — link builders produce correct URIs for E.164 numbers + encoded message text; invalid phone rejected; message truncation/encoding edge cases.
