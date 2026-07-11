import { requireWeddingAccess } from "@/lib/auth/require-wedding-access";
import { RsvpRepository, type RsvpRowDTO } from "@/lib/models/repositories/rsvp.repository";
import { EventRepository } from "@/lib/models/repositories/event.repository";

export type RsvpDashboard = {
  events: {
    eventId: string;
    eventName: string;
    accepted: number;
    declined: number;
    headcount: number;
  }[];
  dietary: string[];
  rows: RsvpRowDTO[];
};

export const RsvpController = {
  async dashboard(userId: string, slug: string): Promise<RsvpDashboard> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    const [rows, events] = await Promise.all([
      RsvpRepository.listByWedding(weddingId),
      EventRepository.listByWedding(weddingId),
    ]);

    const perEvent = events.map((event) => {
      const eventRows = rows.filter((r) => r.eventId === event.id);
      return {
        eventId: event.id,
        eventName: event.name,
        accepted: eventRows.filter((r) => r.status === "ACCEPTED").length,
        declined: eventRows.filter((r) => r.status === "DECLINED").length,
        headcount: eventRows
          .filter((r) => r.status === "ACCEPTED")
          .reduce((sum, r) => sum + r.headcount, 0),
      };
    });

    const dietary = [
      ...new Set(rows.map((r) => r.dietary).filter((d): d is string => !!d)),
    ];

    return { events: perEvent, dietary, rows };
  },
};
