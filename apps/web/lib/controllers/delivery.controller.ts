import { randomBytes } from "crypto";
import type { DeliveryStatus } from "@wedding-card-planner/db";
import { DomainError } from "@/lib/errors/domain-error";
import { requireWeddingAccess } from "@/lib/auth/require-wedding-access";
import { DeliveryRepository, type DeliveryDTO } from "@/lib/models/repositories/delivery.repository";
import { GuestRepository } from "@/lib/models/repositories/guest.repository";
import { InvitationRepository } from "@/lib/models/repositories/invitation.repository";
import { ChannelRepository } from "@/lib/models/repositories/channel.repository";
import { ActivityRepository } from "@/lib/models/repositories/activity.repository";
import { emailService } from "@/lib/services/email.service";
import { whatsappService } from "@/lib/services/whatsapp.service";
import { smsService } from "@/lib/services/sms.service";
import { decryptToken } from "@/lib/services/token-crypto";
import { WhatsAppDeliveryError } from "@/lib/services/errors";

// Per-channel FSM (INV-051):
//   EMAIL:  queued → sent → delivered → opened
//   WA/SMS: link_ready → user_confirmed_sent → opened
const TRANSITIONS: Record<DeliveryStatus, DeliveryStatus[]> = {
  queued: ["sent", "failed"],
  sent: ["delivered", "opened", "failed"],
  delivered: ["opened"],
  opened: [],
  // link_ready → opened: the guest opening the link proves it was sent,
  // even if the couple forgot to tap "I sent it".
  link_ready: ["user_confirmed_sent", "opened", "failed"],
  user_confirmed_sent: ["opened"],
  failed: [],
};

export function canTransition(from: DeliveryStatus, to: DeliveryStatus): boolean {
  return TRANSITIONS[from].includes(to);
}

export type SendResult = {
  sent: number;
  skipped: { guestId: string; guestName: string; reason: string }[];
  links: { deliveryId: string; guestId: string; guestName: string; link: string }[];
};

function buildMessage(template: string, coupleNames: string, inviteUrl: string) {
  return template
    .replaceAll("{couple}", coupleNames)
    .replaceAll("{url}", inviteUrl);
}

export const DeliveryController = {
  async list(userId: string, slug: string): Promise<DeliveryDTO[]> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    return DeliveryRepository.listByWedding(weddingId);
  },

  async sendInvites(
    userId: string,
    slug: string,
    input: {
      invitationId: string;
      guestIds: string[];
      channelId: string;
      message: string;
    }
  ): Promise<SendResult> {
    const { weddingId } = await requireWeddingAccess(slug, userId);

    const channel = await ChannelRepository.findForUser(userId, input.channelId);
    if (!channel) throw new DomainError("NOT_FOUND", "Channel not found.");
    if (!channel.verified) {
      throw new DomainError("VALIDATION", "Verify this channel before sending.");
    }

    const invitation = await InvitationRepository.findById(weddingId, input.invitationId);
    if (!invitation) throw new DomainError("NOT_FOUND", "Invitation not found.");

    const allGuests = await GuestRepository.listByWedding(weddingId);
    const selected = allGuests.filter((g) => input.guestIds.includes(g.id));
    if (selected.length === 0) {
      throw new DomainError("VALIDATION", "Select at least one guest.");
    }

    const needsEmail = channel.type === "EMAIL";
    const automatedWhatsApp =
      channel.type === "WHATSAPP" && channel.businessConnected
        ? await ChannelRepository.findWhatsAppConnection(userId, channel.id)
        : null;
    const eligible = selected.filter((g) => (needsEmail ? g.email : g.phone));
    const skipped = selected
      .filter((g) => !(needsEmail ? g.email : g.phone))
      .map((g) => ({
        guestId: g.id,
        guestName: g.name,
        reason: needsEmail ? "no email" : "no phone number",
      }));

    const coupleNames = `${invitation.content.partner1} & ${invitation.content.partner2}`;
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
    const links: SendResult["links"] = [];
    let sent = 0;

    for (const guest of eligible) {
      const token = randomBytes(16).toString("base64url");
      const inviteUrl = `${baseUrl}/i/${token}`;
      const message = buildMessage(input.message, coupleNames, inviteUrl);

      const delivery = await DeliveryRepository.create({
        weddingId,
        invitationId: invitation.id,
        guestId: guest.id,
        token,
        channel: channel.type,
        senderChannelId: channel.id,
        status: needsEmail || automatedWhatsApp ? "queued" : "link_ready",
      });

      if (automatedWhatsApp) {
        // INV-071: business-initiated template send — no manual handoff.
        try {
          const result = await whatsappService.sendTemplateMessage({
            phoneNumberId: automatedWhatsApp.phoneNumberId,
            accessToken: decryptToken(automatedWhatsApp.encryptedToken),
            to: guest.phone!,
            coupleNames,
            inviteUrl,
          });
          await DeliveryRepository.setStatus(delivery.id, "sent", {
            sentAt: new Date(),
            providerMessageId: result.wamid,
          });
          sent++;
        } catch (error) {
          await DeliveryRepository.setStatus(delivery.id, "failed");
          if (
            error instanceof WhatsAppDeliveryError &&
            error.code === "token_expired"
          ) {
            // The connection is dead — force a re-connect before more sends.
            await ChannelRepository.markUnverified(channel.id);
          }
        }
      } else if (needsEmail) {
        try {
          const result = await emailService.sendInvite({
            to: guest.email!,
            replyTo: channel.value,
            inviteUrl,
            coupleNames,
            message: input.message.includes("{url}") ? undefined : input.message,
          });
          await DeliveryRepository.setStatus(delivery.id, "sent", {
            sentAt: new Date(),
            providerMessageId: result.id,
          });
          sent++;
        } catch {
          await DeliveryRepository.setStatus(delivery.id, "failed");
        }
      } else {
        const link =
          channel.type === "WHATSAPP"
            ? whatsappService.buildInviteLink({ phone: guest.phone!, message })
            : smsService.buildSmsLink({ phone: guest.phone!, body: message });
        links.push({
          deliveryId: delivery.id,
          guestId: guest.id,
          guestName: guest.name,
          link,
        });
        sent++;
      }
    }

    await ActivityRepository.create({
      weddingId,
      type: "invites.sent",
      message: `${sent} invitation${sent === 1 ? "" : "s"} sent via ${channel.type.toLowerCase()}${
        skipped.length ? ` (${skipped.length} skipped)` : ""
      }`,
    });

    return { sent, skipped, links };
  },

  /** INV-061: cancel a delivery that hasn't gone out yet. */
  async cancelPending(userId: string, slug: string, deliveryId: string): Promise<void> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    const delivery = await DeliveryRepository.findForWedding(weddingId, deliveryId);
    if (!delivery) throw new DomainError("NOT_FOUND", "Delivery not found.");
    if (delivery.status !== "queued" && delivery.status !== "link_ready") {
      throw new DomainError(
        "VALIDATION",
        "Only pending deliveries can be cancelled."
      );
    }
    await DeliveryRepository.setStatus(deliveryId, "failed");
  },

  /**
   * INV-061: resend to one guest with an optionally edited message.
   * Issues a fresh token (the old link keeps working only if it was
   * already out); a still-pending original is cancelled first.
   */
  async resendOne(
    userId: string,
    slug: string,
    deliveryId: string,
    message: string
  ): Promise<SendResult> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    const original = await DeliveryRepository.findForWedding(weddingId, deliveryId);
    if (!original) throw new DomainError("NOT_FOUND", "Delivery not found.");

    if (original.status === "queued" || original.status === "link_ready") {
      await DeliveryRepository.setStatus(deliveryId, "failed");
    }

    return this.sendInvites(userId, slug, {
      invitationId: original.invitationId,
      guestIds: [original.guestId],
      channelId: original.senderChannelId,
      message,
    });
  },

  /** INV-054: user confirms they completed the wa.me / sms: handoff. */
  async markUserConfirmedSent(
    userId: string,
    slug: string,
    deliveryId: string
  ): Promise<void> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    const delivery = await DeliveryRepository.findForWedding(weddingId, deliveryId);
    if (!delivery) throw new DomainError("NOT_FOUND", "Delivery not found.");
    if (delivery.status === "user_confirmed_sent") return; // idempotent
    if (!canTransition(delivery.status, "user_confirmed_sent")) {
      throw new DomainError(
        "VALIDATION",
        `Cannot mark a ${delivery.status} delivery as sent.`
      );
    }
    await DeliveryRepository.setStatus(deliveryId, "user_confirmed_sent", {
      sentAt: new Date(),
    });
  },

  /**
   * INV-051/071: applies a provider status event (Resend or WhatsApp Cloud)
   * idempotently. Returns false when the message is unknown (dead-letter).
   */
  async handleProviderEvent(
    providerMessageId: string,
    event: "sent" | "delivered" | "opened" | "failed"
  ): Promise<boolean> {
    const delivery = await DeliveryRepository.findByProviderMessageId(providerMessageId);
    if (!delivery) return false;

    if (delivery.status === event) return true; // duplicate event — no-op
    if (!canTransition(delivery.status, event)) return true; // stale/out-of-order — ignore

    const stamps: Record<string, Partial<{ sentAt: Date; deliveredAt: Date; openedAt: Date }>> = {
      sent: { sentAt: new Date() },
      delivered: { deliveredAt: new Date() },
      opened: { openedAt: new Date() },
      failed: {},
    };
    await DeliveryRepository.setStatus(delivery.id, event, stamps[event]);
    return true;
  },
};
