# WhatsApp Business Cloud API Setup (INV-070 runbook)

Automated invite sends use Meta's official Cloud API. In dev/CI everything
runs against `WHATSAPP_PROVIDER=fake`; this runbook is the production path.

## 1. Meta app
1. developers.facebook.com → Create App → type **Business**.
2. Add the **WhatsApp** product. Complete **Business Verification** (required
   for Embedded Signup and template messaging beyond test numbers).
3. Note `META_APP_ID`, `META_APP_SECRET` → env.

## 2. Embedded Signup
1. WhatsApp → Embedded Signup → create a configuration; allowed domains =
   your app origin.
2. The channel settings page launches the popup (FB JS SDK); the returned
   `code` is posted to our `connectWhatsAppBusiness` action, which exchanges
   it via Graph and stores the WABA id, phone-number id, and an encrypted
   business token (`WA_TOKEN_SECRET` must be set — 32+ random bytes).
3. **Tell users clearly:** the number they register becomes a WhatsApp
   Business Platform number and stops working in the consumer WhatsApp app.

## 3. Message template
1. WhatsApp Manager → Message Templates → create `invitee_wedding_invite`
   (category: MARKETING or UTILITY as approved), language `en`:
   > You're invited to {{1}}'s wedding! View your invitation: {{2}}
2. Wait for approval (states: PENDING → APPROVED / REJECTED). If rejected,
   adjust copy and resubmit — the code reads the name/language from
   `WA_INVITE_TEMPLATE_NAME` / `WA_INVITE_TEMPLATE_LANG`, so an alternate
   approved template can be swapped in without a deploy.

## 4. Status webhook
1. App → WhatsApp → Configuration → Webhook:
   - Callback URL: `{NEXT_PUBLIC_APP_URL}/api/webhooks/whatsapp`
   - Verify token: the value of `WA_VERIFY_TOKEN` (any random string)
   - Subscribe to the `messages` field (delivers `statuses`: sent /
     delivered / read / failed).
2. `META_APP_SECRET` is used to verify `X-Hub-Signature-256` on every POST.

## 5. Manual verification checklist (can't run in CI)
- [ ] Embedded Signup completes and the channel card shows "Business · automated"
- [ ] Template send arrives on a real device from the business number
- [ ] Board progresses sent → delivered → opened (read) via webhooks alone
- [ ] Revoking the token flips the channel to unverified on the next send

## Env summary
| Var | Purpose |
|-----|---------|
| `WHATSAPP_PROVIDER` | `fake` (dev/CI) or unset/`real` (production) |
| `META_APP_ID`, `META_APP_SECRET` | Graph credentials + webhook signature |
| `META_GRAPH_VERSION` | default `v21.0` |
| `WA_VERIFY_TOKEN` | webhook GET handshake |
| `WA_TOKEN_SECRET` | AES key material for business tokens at rest |
| `WA_INVITE_TEMPLATE_NAME` / `_LANG` | template override (defaults `invitee_wedding_invite` / `en`) |
