import { DomainError } from "@/lib/errors/domain-error";
import { activityRepository } from "@/lib/models/repositories/activity.repository";
import { eventRepository } from "@/lib/models/repositories/event.repository";
import {
  createEventSchema,
  updateEventSchema,
  type CreateEventInput,
  type UpdateEventInput,
} from "@/lib/validators/event.schema";

export const eventController = {
  async list(weddingId: string) {
    return eventRepository.listForWedding(weddingId);
  },

  async create(weddingId: string, input: CreateEventInput) {
    const data = createEventSchema.parse(input);
    const event = await eventRepository.create(weddingId, data);
    await activityRepository.create(weddingId, "event.created", `Event "${event.name}" added`);
    return event;
  },

  async update(weddingId: string, eventId: string, input: UpdateEventInput) {
    const data = updateEventSchema.parse(input);
    const event = await eventRepository.findById(eventId);
    if (!event || event.weddingId !== weddingId) {
      throw new DomainError("NOT_FOUND", "Event not found");
    }
    return eventRepository.update(eventId, data);
  },

  async delete(weddingId: string, eventId: string) {
    const event = await eventRepository.findById(eventId);
    if (!event || event.weddingId !== weddingId) {
      throw new DomainError("NOT_FOUND", "Event not found");
    }
    await eventRepository.delete(eventId);
    await activityRepository.create(weddingId, "event.deleted", `Event "${event.name}" removed`);
  },
};
