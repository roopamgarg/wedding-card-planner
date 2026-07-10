import { DomainError } from "@/lib/errors/domain-error";
import { deliveryRepository } from "@/lib/models/repositories/delivery.repository";
import { guestRepository } from "@/lib/models/repositories/guest.repository";
import { rsvpRepository } from "@/lib/models/repositories/rsvp.repository";
import { RsvpStatus } from "@wedding-card-planner/db";
import { z } from "zod";

const publicRsvpSchema = z.object({
  status: z.nativeEnum(RsvpStatus),
  eventIds: z.array(z.string()).optional(),
  message: z.string().optional(),
  plusOne: z.number().int().min(0).optional(),
  dietaryNotes: z.string().optional(),
});

export const publicController = {
  async getInviteByToken(token: string) {
    const delivery = await deliveryRepository.findByToken(token);
    if (delivery) {
      if (delivery.status !== "opened") {
        await deliveryRepository.updateStatus(delivery.id, "opened").catch(() => null);
      }
      const content = delivery.invitation.contentJson as Record<string, unknown>;
      return {
        couple: `${delivery.wedding.partner1} & ${delivery.wedding.partner2}`,
        eventName: (content.eventName as string) ?? delivery.invitation.name,
        eventDate: delivery.wedding.date?.toISOString() ?? null,
        venue: (content.venue as string) ?? null,
        invitation: {
          title: (content.title as string) ?? "You're Invited",
          body: (content.body as string) ?? delivery.message ?? "",
          accentColor: (content.accentColor as string) ?? "#800020",
        },
        rsvpToken: delivery.guest.inviteToken,
      };
    }

    const guest = await guestRepository.findByInviteToken(token);
    if (!guest) throw new DomainError("NOT_FOUND", "Invitation not found");

    return {
      couple: `${guest.wedding.partner1} & ${guest.wedding.partner2}`,
      eventName: "Wedding Celebration",
      eventDate: guest.wedding.date?.toISOString() ?? null,
      venue: null,
      invitation: {
        title: "You're Invited",
        body: `Dear ${guest.name}, we would be honoured by your presence.`,
        accentColor: "#800020",
      },
      rsvpToken: guest.inviteToken,
    };
  },

  async getRsvpByToken(inviteToken: string) {
    const guest = await guestRepository.findByInviteToken(inviteToken);
    if (!guest) throw new DomainError("NOT_FOUND", "RSVP not found");

    const access = await guestRepository.listEventAccess(guest.id);
    const rsvps = await rsvpRepository.findByGuestToken(inviteToken);
    const responded = rsvps[0];

    return {
      guestName: guest.name,
      events: access.map((a) => ({
        id: a.eventId,
        name: a.event.name,
        selected: a.hasAccess,
      })),
      currentStatus: responded?.status ?? "pending",
    };
  },

  async submitRsvp(inviteToken: string, input: z.infer<typeof publicRsvpSchema>) {
    const data = publicRsvpSchema.parse(input);
    const guest = await guestRepository.findByInviteToken(inviteToken);
    if (!guest) throw new DomainError("NOT_FOUND", "RSVP not found");

    const eventId = data.eventIds?.[0] ?? null;
    await rsvpRepository.upsert(guest.id, eventId, {
      weddingId: guest.weddingId,
      status: data.status,
      message: data.message,
      plusOne: data.plusOne,
      dietaryNotes: data.dietaryNotes,
    });

    return { success: true };
  },
};
