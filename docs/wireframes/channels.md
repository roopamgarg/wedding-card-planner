# Channel Linking — Wireframes (INV-053)

Gate artifact for INV-040/041. Visual language: `heritage_modernity/DESIGN.md`; sender UI reference: `designs/.../invitee_review_before_sending/`.

## Settings page `/w/[slug]/settings/channels`

```
┌────────────────────────────────────────────────────────────┐
│ Sender Channels                                            │
│ Link how you'll send invites. Guests reply directly to you.│
│                                                            │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐         │
│ │ WhatsApp     │ │ Direct (SMS) │ │ Email        │         │
│ │ ○ Not linked │ │ ○ Not linked │ │ ● Verified   │         │
│ │ [phone input]│ │ [phone input]│ │ you@mail.com │         │
│ │ [Link]       │ │ [Link]       │ │ [Disconnect] │         │
│ └──────────────┘ └──────────────┘ └──────────────┘         │
└────────────────────────────────────────────────────────────┘
```

Card states: **Not linked** (input + Link) → **Pending verification** (OTP input + Verify / Resend / Cancel) → **Verified** (value + Disconnect).

## Flows

**Link + verify:** enter value → Link → card flips to OTP entry ("We sent a 6-digit code") → enter code → Verify → Verified badge. Code TTL 10 min.

**Wrong code:** inline error "That code didn't match" + attempts remaining. After 5 failures the challenge locks: "Too many attempts — request a new code" (Resend only).

**Expired code:** "That code expired — request a new one" (Resend re-issues, resets attempts).

**Resend:** new code, new TTL, resets attempts. Cancel removes the pending channel.

**Disconnect:** confirm popover. Blocked with a clear message when it's the **last verified channel**: "This is your only sending channel — link another before disconnecting it."

**Dev note (MVP):** SMS/WhatsApp codes have no Twilio yet — in non-production the code is echoed in the pending card ("Dev code: 123456"); email codes go via EmailService (fake provider in tests).

## Share hub blocker (INV-042)

```
┌────────────────────────────────────────────┐
│  ✉  Link a channel to start sending        │
│  Invites go out from YOUR WhatsApp, SMS,   │
│  or email. Link at least one to continue.  │
│           [ Link a channel → ]             │
└────────────────────────────────────────────┘
```

Send button stays disabled while zero verified channels; the gate links to `/w/[slug]/settings/channels`.
