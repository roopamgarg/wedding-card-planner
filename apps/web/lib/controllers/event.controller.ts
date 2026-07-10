import { DomainError } from "@/lib/errors/domain-error";
import { requireWeddingAccess } from "@/lib/auth/require-wedding-access";
import { EventRepository, type EventDTO } from "@/lib/models/repositories/event.repository";
import { ActivityRepository } from "@/lib/models/repositories/activity.repository";
import { eventInputSchema } from "@/lib/validators/event.schema";

export const EventController = {
  async list(userId: string, slug: string): Promise<EventDTO[]> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    return EventRepository.listByWedding(weddingId);
  },

  async create(userId: string, slug: string, rawInput: unknown): Promise<EventDTO> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    const parsed = eventInputSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new DomainError("VALIDATION", parsed.error.issues[0].message);
    }
    const event = await EventRepository.create(weddingId, parsed.data);
    await ActivityRepository.create({
      weddingId,
      type: "event.created",
      message: `Event "${event.name}" added`,
    });
    return event;
  },

  async update(
    userId: string,
    slug: string,
    eventId: string,
    rawInput: unknown
  ): Promise<EventDTO> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    const parsed = eventInputSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new DomainError("VALIDATION", parsed.error.issues[0].message);
    }
    const event = await EventRepository.update(weddingId, eventId, parsed.data);
    if (!event) throw new DomainError("NOT_FOUND", "Event not found.");
    await ActivityRepository.create({
      weddingId,
      type: "event.updated",
      message: `Event "${event.name}" updated`,
    });
    return event;
  },

  async toggleActive(userId: string, slug: string, eventId: string): Promise<EventDTO> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    const event = await EventRepository.toggleActive(weddingId, eventId);
    if (!event) throw new DomainError("NOT_FOUND", "Event not found.");
    await ActivityRepository.create({
      weddingId,
      type: "event.toggled",
      message: `Event "${event.name}" ${event.active ? "activated" : "deactivated"}`,
    });
    return event;
  },

  async delete(userId: string, slug: string, eventId: string): Promise<void> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    const deleted = await EventRepository.delete(weddingId, eventId);
    if (!deleted) throw new DomainError("NOT_FOUND", "Event not found.");
    await ActivityRepository.create({
      weddingId,
      type: "event.deleted",
      message: "An event was removed",
    });
  },

  async reorder(userId: string, slug: string, orderedIds: string[]): Promise<EventDTO[]> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    await EventRepository.reorder(weddingId, orderedIds);
    return EventRepository.listByWedding(weddingId);
  },
};
