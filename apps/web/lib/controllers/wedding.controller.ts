import { DomainError } from "@/lib/errors/domain-error";
import { WeddingRepository } from "@/lib/models/repositories/wedding.repository";
import { ActivityRepository } from "@/lib/models/repositories/activity.repository";
import { createWeddingSchema } from "@/lib/validators/wedding.schema";

export const WeddingController = {
  async create(userId: string, rawInput: unknown): Promise<{ slug: string }> {
    const parsed = createWeddingSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new DomainError("VALIDATION", parsed.error.issues[0].message);
    }
    const input = parsed.data;

    const slug = await WeddingRepository.generateUniqueSlug(
      input.partner1,
      input.partner2
    );
    const wedding = await WeddingRepository.create({
      slug,
      partner1: input.partner1,
      partner2: input.partner2,
      date: input.date,
      themeId: input.themeId,
      ownerId: userId,
      eventNames: input.events,
    });

    await ActivityRepository.create({
      weddingId: wedding.id,
      type: "wedding.created",
      message: `${input.partner1} & ${input.partner2}'s wedding was created`,
    });

    return { slug: wedding.slug };
  },

  async listForUser(userId: string) {
    return WeddingRepository.listForUser(userId);
  },
};
