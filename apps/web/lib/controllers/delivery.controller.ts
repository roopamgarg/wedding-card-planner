import { ChannelType } from "@wedding-card-planner/db";
import { DomainError } from "@/lib/errors/domain-error";
import { activityRepository } from "@/lib/models/repositories/activity.repository";
import { deliveryRepository } from "@/lib/models/repositories/delivery.repository";
import { guestRepository } from "@/lib/models/repositories/guest.repository";
import { invitationRepository } from "@/lib/models/repositories/invitation.repository";
import { emailService, smsService, whatsappService } from "@/lib/services";
import { sendInvitesSchema, type SendInvitesInput } from "@/lib/validators/delivery.schema";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

function inviteMessage(guestName: string, token: string, custom?: string) {
  const link = `${APP_URL}/i/${token}`;
  return custom ?? `Hi ${guestName}, you're invited! View your invitation: ${link}`;
}

export const deliveryController = {
  list(weddingId: string) {
    return deliveryRepository.listForWedding(weddingId);
  },

  async sendInvites(weddingId: string, input: SendInvitesInput) {
    const { invitationId, guestIds, channel, senderChannelId, message } =
      sendInvitesSchema.parse(input);

    const invitation = await invitationRepository.findById(invitationId);
    if (!invitation || invitation.weddingId !== weddingId) {
      throw new DomainError("NOT_FOUND", "Invitation not found");
    }

    const deliveries = [];
    for (const guestId of guestIds) {
      const guest = await guestRepository.findById(guestId);
      if (!guest || guest.weddingId !== weddingId) continue;

      const delivery = await deliveryRepository.create({
        wedding: { connect: { id: weddingId } },
        invitation: { connect: { id: invitationId } },
        guest: { connect: { id: guestId } },
        channel,
        message: message ?? inviteMessage(guest.name, guest.inviteToken),
        ...(senderChannelId
          ? { senderChannel: { connect: { id: senderChannelId } } }
          : {}),
      });

      const body = delivery.message ?? inviteMessage(guest.name, delivery.token, message);

      if (channel === ChannelType.EMAIL && guest.email) {
        await emailService.sendInvite(guest.email, `Invitation from ${invitation.name}`, body);
        await deliveryRepository.updateStatus(delivery.id, "sent");
      } else if (channel === ChannelType.WHATSAPP && guest.phone) {
        whatsappService.buildInviteLink(guest.phone, body);
        await deliveryRepository.updateStatus(delivery.id, "link_ready");
      } else if (channel === ChannelType.SMS && guest.phone) {
        smsService.buildSmsLink(guest.phone, body);
        await deliveryRepository.updateStatus(delivery.id, "link_ready");
      }

      deliveries.push(delivery);
    }

    await activityRepository.create(
      weddingId,
      "delivery.queued",
      `Sent ${deliveries.length} invitation(s) via ${channel}`,
    );
    return deliveries;
  },

  async markAsSent(weddingId: string, deliveryId: string) {
    const delivery = await deliveryRepository.findById(deliveryId);
    if (!delivery || delivery.weddingId !== weddingId) {
      throw new DomainError("NOT_FOUND", "Delivery not found");
    }
    return deliveryRepository.updateStatus(deliveryId, "user_confirmed_sent");
  },

  async resend(weddingId: string, deliveryId: string) {
    const delivery = await deliveryRepository.findById(deliveryId);
    if (!delivery || delivery.weddingId !== weddingId) {
      throw new DomainError("NOT_FOUND", "Delivery not found");
    }
    return deliveryRepository.updateStatus(deliveryId, "queued");
  },

  async cancel(weddingId: string, deliveryId: string) {
    const delivery = await deliveryRepository.findById(deliveryId);
    if (!delivery || delivery.weddingId !== weddingId) {
      throw new DomainError("NOT_FOUND", "Delivery not found");
    }
    return deliveryRepository.updateStatus(deliveryId, "failed");
  },
};
