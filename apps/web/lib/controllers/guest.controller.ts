import { DomainError } from "@/lib/errors/domain-error";
import { requireWeddingAccess } from "@/lib/auth/require-wedding-access";
import { GuestRepository, type GuestDTO } from "@/lib/models/repositories/guest.repository";
import {
  GuestCircleRepository,
  type CircleDTO,
} from "@/lib/models/repositories/guest-circle.repository";
import { ActivityRepository } from "@/lib/models/repositories/activity.repository";
import {
  bulkGuestsSchema,
  circleNameSchema,
  guestInputSchema,
} from "@/lib/validators/guest.schema";

export const GuestController = {
  // ---------- Circles ----------

  async listCircles(userId: string, slug: string): Promise<CircleDTO[]> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    return GuestCircleRepository.listByWedding(weddingId);
  },

  async createCircle(userId: string, slug: string, rawInput: unknown): Promise<CircleDTO> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    const parsed = circleNameSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new DomainError("VALIDATION", parsed.error.issues[0].message);
    }
    return GuestCircleRepository.create(weddingId, parsed.data.name);
  },

  async renameCircle(
    userId: string,
    slug: string,
    circleId: string,
    rawInput: unknown
  ): Promise<void> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    const parsed = circleNameSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new DomainError("VALIDATION", parsed.error.issues[0].message);
    }
    const ok = await GuestCircleRepository.rename(weddingId, circleId, parsed.data.name);
    if (!ok) throw new DomainError("NOT_FOUND", "Circle not found.");
  },

  async deleteCircle(userId: string, slug: string, circleId: string): Promise<void> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    const count = await GuestCircleRepository.countGuests(weddingId, circleId);
    if (count === null) throw new DomainError("NOT_FOUND", "Circle not found.");
    if (count > 0) {
      throw new DomainError(
        "CONFLICT",
        "Move its guests to another circle before deleting this one."
      );
    }
    await GuestCircleRepository.delete(weddingId, circleId);
  },

  // ---------- Guests ----------

  async listGuests(userId: string, slug: string): Promise<GuestDTO[]> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    return GuestRepository.listByWedding(weddingId);
  },

  async createGuest(userId: string, slug: string, rawInput: unknown): Promise<GuestDTO> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    const parsed = guestInputSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new DomainError("VALIDATION", parsed.error.issues[0].message);
    }
    const guest = await GuestRepository.create(weddingId, parsed.data);
    await ActivityRepository.create({
      weddingId,
      type: "guest.added",
      message: `${guest.name} added to the guest list`,
    });
    return guest;
  },

  async bulkAddGuests(userId: string, slug: string, rawInput: unknown): Promise<number> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    const parsed = bulkGuestsSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new DomainError("VALIDATION", parsed.error.issues[0].message);
    }
    const count = await GuestRepository.bulkCreate(weddingId, parsed.data);
    await ActivityRepository.create({
      weddingId,
      type: "guest.bulk_added",
      message: `${count} guests added from paste import`,
    });
    return count;
  },

  async updateGuest(
    userId: string,
    slug: string,
    guestId: string,
    rawInput: unknown
  ): Promise<GuestDTO> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    const parsed = guestInputSchema.partial().safeParse(rawInput);
    if (!parsed.success) {
      throw new DomainError("VALIDATION", parsed.error.issues[0].message);
    }
    const guest = await GuestRepository.update(weddingId, guestId, parsed.data);
    if (!guest) throw new DomainError("NOT_FOUND", "Guest not found.");
    return guest;
  },

  async deleteGuest(userId: string, slug: string, guestId: string): Promise<void> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    const deleted = await GuestRepository.delete(weddingId, guestId);
    if (!deleted) throw new DomainError("NOT_FOUND", "Guest not found.");
  },

  // ---------- Access matrix ----------

  async toggleEventAccess(
    userId: string,
    slug: string,
    guestId: string,
    eventId: string,
    invited: boolean
  ): Promise<boolean> {
    const { weddingId } = await requireWeddingAccess(slug, userId);
    const result = await GuestRepository.setEventAccess(
      weddingId,
      guestId,
      eventId,
      invited
    );
    if (result === null) {
      throw new DomainError("NOT_FOUND", "Guest or event not found.");
    }
    return result;
  },
};
