import { EmailDeliveryError } from "./errors";

export type SendInviteEmailParams = {
  to: string;
  replyTo?: string;
  inviteUrl: string;
  coupleNames: string;
  message?: string;
};

export type SendVerificationParams = {
  to: string;
  code: string;
};

export type SentEmail = { id: string };

interface EmailProvider {
  send(params: {
    to: string;
    replyTo?: string;
    subject: string;
    html: string;
  }): Promise<SentEmail>;
}

/** In-memory fake for tests/e2e (EMAIL_PROVIDER=fake). */
export const fakeEmailOutbox: Array<{
  to: string;
  replyTo?: string;
  subject: string;
  html: string;
}> = [];

const fakeProvider: EmailProvider = {
  async send(params) {
    fakeEmailOutbox.push(params);
    return { id: `fake-${fakeEmailOutbox.length}` };
  },
};

function resendProvider(): EmailProvider {
  return {
    async send(params) {
      // ponytail: lazy import keeps the SDK out of test bundles; Resend is
      // imported only inside this file per the service-layer rule.
      const { Resend } = await import("resend");
      const resend = new Resend(process.env.RESEND_API_KEY);
      const { data, error } = await resend.emails.send({
        from: process.env.EMAIL_FROM ?? "Invitee <invites@invitee.app>",
        to: params.to,
        replyTo: params.replyTo,
        subject: params.subject,
        html: params.html,
      });
      if (error || !data) {
        throw new EmailDeliveryError(error?.message ?? "Email send failed");
      }
      return { id: data.id };
    },
  };
}

function provider(): EmailProvider {
  return process.env.EMAIL_PROVIDER === "fake" ? fakeProvider : resendProvider();
}

export const emailService = {
  async sendInvite(params: SendInviteEmailParams): Promise<SentEmail> {
    try {
      return await provider().send({
        to: params.to,
        replyTo: params.replyTo,
        subject: `You're invited — ${params.coupleNames}`,
        html: `
          <div style="font-family: Georgia, serif; text-align: center; padding: 32px;">
            <p style="letter-spacing: 2px; text-transform: uppercase; color: #888;">You are invited to the wedding of</p>
            <h1 style="color: #800020;">${params.coupleNames}</h1>
            ${params.message ? `<p style="font-style: italic;">${params.message}</p>` : ""}
            <p><a href="${params.inviteUrl}" style="background: #800020; color: #fff; padding: 12px 28px; border-radius: 999px; text-decoration: none;">View your invitation</a></p>
          </div>`,
      });
    } catch (error) {
      if (error instanceof EmailDeliveryError) throw error;
      throw new EmailDeliveryError(
        error instanceof Error ? error.message : "Email send failed"
      );
    }
  },

  async sendVerification(params: SendVerificationParams): Promise<SentEmail> {
    try {
      return await provider().send({
        to: params.to,
        subject: "Your Invitee verification code",
        html: `<p>Your verification code is <strong style="font-size: 20px; letter-spacing: 4px;">${params.code}</strong>. It expires in 10 minutes.</p>`,
      });
    } catch (error) {
      if (error instanceof EmailDeliveryError) throw error;
      throw new EmailDeliveryError(
        error instanceof Error ? error.message : "Email send failed"
      );
    }
  },
};
