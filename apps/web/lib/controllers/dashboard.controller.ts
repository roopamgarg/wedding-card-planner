import { requireWeddingAccess } from "@/lib/auth/require-wedding-access";
import { DomainError } from "@/lib/errors/domain-error";
import { WeddingRepository } from "@/lib/models/repositories/wedding.repository";
import { GuestRepository } from "@/lib/models/repositories/guest.repository";
import { DeliveryRepository } from "@/lib/models/repositories/delivery.repository";
import { RsvpRepository } from "@/lib/models/repositories/rsvp.repository";
import { ActivityRepository, type ActivityDTO } from "@/lib/models/repositories/activity.repository";
import { TodoRepository, type TodoDTO } from "@/lib/models/repositories/todo.repository";
import { InvitationRepository } from "@/lib/models/repositories/invitation.repository";
import { ChannelRepository } from "@/lib/models/repositories/channel.repository";

export type DashboardOverview = {
  partner1: string;
  partner2: string;
  date: Date | null;
  stats: {
    guests: number;
    confirmedHeadcount: number;
    sent: number;
    opened: number;
  };
  setup: {
    hasGuests: boolean;
    hasInvitation: boolean;
    hasChannel: boolean;
    hasSent: boolean;
  };
  activities: ActivityDTO[];
  todos: TodoDTO[];
};

const SENT_STATUSES = new Set([
  "sent",
  "delivered",
  "opened",
  "user_confirmed_sent",
]);

export const DashboardController = {
  async overview(userId: string, slug: string): Promise<DashboardOverview> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    const wedding = await WeddingRepository.findBySlug(slug);
    if (!wedding) throw new DomainError("NOT_FOUND", "Wedding not found.");

    const [guests, deliveries, rsvps, activities, todos, invitations, channels] =
      await Promise.all([
        GuestRepository.listByWedding(weddingId),
        DeliveryRepository.listByWedding(weddingId),
        RsvpRepository.listByWedding(weddingId),
        ActivityRepository.listByWedding(weddingId, 10),
        TodoRepository.listByWedding(weddingId),
        InvitationRepository.listByWedding(weddingId),
        ChannelRepository.listVerifiedForUser(userId),
      ]);

    // One headcount per guest (they submit a single party size across events).
    const confirmedHeadcount = [
      ...new Map(
        rsvps.filter((r) => r.status === "ACCEPTED").map((r) => [r.guestId, r.headcount])
      ).values(),
    ].reduce((sum, h) => sum + h, 0);

    const sent = deliveries.filter((d) => SENT_STATUSES.has(d.status)).length;
    const opened = deliveries.filter((d) => d.status === "opened").length;

    return {
      partner1: wedding.partner1,
      partner2: wedding.partner2,
      date: wedding.date,
      stats: { guests: guests.length, confirmedHeadcount, sent, opened },
      setup: {
        hasGuests: guests.length > 0,
        hasInvitation: invitations.length > 0,
        hasChannel: channels.length > 0,
        hasSent: sent > 0,
      },
      activities,
      todos,
    };
  },
};
