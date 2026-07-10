import { DomainError } from "@/lib/errors/domain-error";
import { activityRepository } from "@/lib/models/repositories/activity.repository";
import { guestRepository } from "@/lib/models/repositories/guest.repository";
import {
  createCircleSchema,
  createGuestSchema,
  pasteGuestsSchema,
  toggleEventAccessSchema,
  updateGuestSchema,
  type CreateCircleInput,
  type CreateGuestInput,
  type PasteGuestsInput,
  type ToggleEventAccessInput,
  type UpdateGuestInput,
} from "@/lib/validators/guest.schema";

function parseGuestLine(line: string) {
  const parts = line.split(/[,\t]/).map((p) => p.trim()).filter(Boolean);
  if (!parts[0]) return null;
  return {
    name: parts[0],
    email: parts[1] || undefined,
    phone: parts[2] || undefined,
  };
}

export const guestController = {
  async list(weddingId: string) {
    return guestRepository.listForWedding(weddingId);
  },

  async create(weddingId: string, input: CreateGuestInput) {
    const data = createGuestSchema.parse(input);
    const guest = await guestRepository.create(weddingId, {
      ...data,
      email: data.email || undefined,
    });
    await activityRepository.create(weddingId, "guest.added", `Guest "${guest.name}" added`);
    return guest;
  },

  async update(weddingId: string, guestId: string, input: UpdateGuestInput) {
    const data = updateGuestSchema.parse(input);
    const guest = await guestRepository.findById(guestId);
    if (!guest || guest.weddingId !== weddingId) {
      throw new DomainError("NOT_FOUND", "Guest not found");
    }
    return guestRepository.update(guestId, { ...data, email: data.email || undefined });
  },

  async delete(weddingId: string, guestId: string) {
    const guest = await guestRepository.findById(guestId);
    if (!guest || guest.weddingId !== weddingId) {
      throw new DomainError("NOT_FOUND", "Guest not found");
    }
    await guestRepository.delete(guestId);
    await activityRepository.create(weddingId, "guest.removed", `Guest "${guest.name}" removed`);
  },

  async pasteImport(weddingId: string, input: PasteGuestsInput) {
    const { text, circleId } = pasteGuestsSchema.parse(input);
    const guests = text
      .split(/\n/)
      .map(parseGuestLine)
      .filter((g): g is NonNullable<typeof g> => g !== null);

    if (guests.length === 0) {
      throw new DomainError("INVALID_INPUT", "No valid guest lines found");
    }

    await guestRepository.createMany(
      weddingId,
      guests.map((g) => ({ ...g, circleId })),
    );
    await activityRepository.create(
      weddingId,
      "guest.imported",
      `Imported ${guests.length} guests`,
    );
    return { count: guests.length };
  },

  async toggleEventAccess(weddingId: string, input: ToggleEventAccessInput) {
    const { guestId, eventId, hasAccess } = toggleEventAccessSchema.parse(input);
    const guest = await guestRepository.findById(guestId);
    if (!guest || guest.weddingId !== weddingId) {
      throw new DomainError("NOT_FOUND", "Guest not found");
    }
    return guestRepository.toggleEventAccess(guestId, eventId, hasAccess);
  },

  async listCircles(weddingId: string) {
    return guestRepository.listCircles(weddingId);
  },

  async createCircle(weddingId: string, input: CreateCircleInput) {
    const data = createCircleSchema.parse(input);
    return guestRepository.createCircle(weddingId, data);
  },

  async listEventAccess(weddingId: string) {
    return guestRepository.listEventAccessForWedding(weddingId);
  },
};
