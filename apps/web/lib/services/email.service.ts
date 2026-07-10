import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const from = process.env.RESEND_FROM ?? "Invitee <onboarding@resend.dev>";

async function send(to: string, subject: string, html: string) {
  if (!resend) {
    // ponytail: console mock when no API key; upgrade to structured logger
    console.info("[email:mock]", { to, subject });
    return { id: "mock" };
  }
  return resend.emails.send({ from, to, subject, html });
}

export const emailService = {
  sendInvite: (to: string, subject: string, html: string) => send(to, subject, html),
  sendVerification: (to: string, code: string) =>
    send(to, "Verify your channel", `<p>Your verification code is <strong>${code}</strong></p>`),
};
