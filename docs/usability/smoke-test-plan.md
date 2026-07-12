# Usability Smoke Test Plan (INV-062)

Manual validation, capped at one day. **Pass gate:** all 6 participants complete without a blocker. Any P0 finding blocks W9 until fixed.

## Participants
- 3 "couples" (planners) — mix of tech comfort; at least 1 on mobile
- 3 "guests" — all on mobile

## Couple tasks (per participant, ~20 min)
1. Sign up and complete onboarding for a wedding with 3 events.
2. Add 6 guests (at least 2 via paste import) and organize them into circles.
3. Use the access matrix to invite only Family to Haldi.
4. Pick a template and personalize the invitation (change venue + message).
5. Link a sender channel and complete OTP verification.
6. Send invites to Family via their preferred channel; complete the
   "I sent it" handoff for at least one deep-link send.
7. Find who has opened their invite on the delivery board.

## Guest tasks (per participant, ~5 min, mobile)
1. Open the invite link received; read the invitation.
2. RSVP: accept one event, decline another, set party size 2, add a
   dietary note.
3. Reopen the link and change the response.

## Observation checklist
- Where do they hesitate > 10s? What do they say out loud?
- Any dead ends (needed the back button / URL editing)?
- Matrix comprehension: do they understand rows × columns without help?
- Channel OTP: does the resend/error path make sense?
- Guest: is the RSVP confirmation clearly felt as "done"?

## Severity
- **P0** — cannot complete a task (blocks W9)
- **P1** — completed with confusion/workaround (fix before launch)
- **P2** — polish

## Results
| # | Role | Completed? | Findings (severity) |
|---|------|-----------|---------------------|
| 1 | Couple | | |
| 2 | Couple | | |
| 3 | Couple | | |
| 4 | Guest | | |
| 5 | Guest | | |
| 6 | Guest | | |
