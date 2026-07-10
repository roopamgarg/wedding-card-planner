import { deliveryRepository } from "@/lib/models/repositories/delivery.repository";
import { activityRepository } from "@/lib/models/repositories/activity.repository";
import { guestRepository } from "@/lib/models/repositories/guest.repository";
import { rsvpRepository } from "@/lib/models/repositories/rsvp.repository";
import { todoRepository } from "@/lib/models/repositories/todo.repository";
import { weddingRepository } from "@/lib/models/repositories/wedding.repository";
import { DomainError } from "@/lib/errors/domain-error";

export const dashboardController = {
  async stats(weddingId: string) {
    const [guests, deliveries, rsvpStats, todos] = await Promise.all([
      guestRepository.listForWedding(weddingId),
      deliveryRepository.listForWedding(weddingId),
      rsvpRepository.statsForWedding(weddingId),
      todoRepository.listForWedding(weddingId),
    ]);

    const rsvpCounts = Object.fromEntries(
      rsvpStats.map((r) => [r.status, r._count.status]),
    );

    return {
      guestCount: guests.length,
      deliveryCount: deliveries.length,
      sentCount: deliveries.filter((d) =>
        ["sent", "delivered", "opened", "user_confirmed_sent"].includes(d.status),
      ).length,
      rsvpCounts,
      todoCount: todos.length,
      todoCompleted: todos.filter((t) => t.completed).length,
    };
  },

  activity(weddingId: string, limit?: number) {
    return activityRepository.listForWedding(weddingId, limit);
  },

  async countdown(weddingId: string) {
    const wedding = await weddingRepository.findById(weddingId);
    if (!wedding) throw new DomainError("NOT_FOUND", "Wedding not found");
    if (!wedding.date) return { daysUntil: null, date: null };

    const now = new Date();
    const diff = wedding.date.getTime() - now.getTime();
    const daysUntil = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return { daysUntil: Math.max(daysUntil, 0), date: wedding.date };
  },
};
