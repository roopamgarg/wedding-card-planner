import { DomainError } from "@/lib/errors/domain-error";
import { activityRepository } from "@/lib/models/repositories/activity.repository";
import { weddingRepository } from "@/lib/models/repositories/wedding.repository";
import {
  createWeddingSchema,
  updateWeddingSchema,
  type CreateWeddingInput,
  type UpdateWeddingInput,
} from "@/lib/validators/wedding.schema";
import { slugifyCouple, withSlugSuffix } from "@/lib/utils/slug";

async function uniqueSlug(partner1: string, partner2: string): Promise<string> {
  const base = slugifyCouple(partner1, partner2);
  // ponytail: O(n) suffix scan; upgrade to DB sequence if slug collisions spike
  for (let i = 0; i < 100; i++) {
    const slug = withSlugSuffix(base, i);
    const existing = await weddingRepository.slugExists(slug);
    if (!existing) return slug;
  }
  throw new DomainError("SLUG_EXHAUSTED", "Could not generate a unique wedding slug");
}

export const weddingController = {
  async create(userId: string, input: CreateWeddingInput) {
    const data = createWeddingSchema.parse(input);
    const slug = await uniqueSlug(data.partner1, data.partner2);
    const wedding = await weddingRepository.create({ ...data, slug, ownerId: userId });
    await activityRepository.create(
      wedding.id,
      "wedding.created",
      `${data.partner1} & ${data.partner2} wedding created`,
    );
    return wedding;
  },

  async listForUser(userId: string) {
    return weddingRepository.listForUser(userId);
  },

  async getBySlug(slug: string) {
    const wedding = await weddingRepository.findBySlug(slug);
    if (!wedding) throw new DomainError("NOT_FOUND", "Wedding not found");
    return wedding;
  },

  async getById(id: string) {
    const wedding = await weddingRepository.findById(id);
    if (!wedding) throw new DomainError("NOT_FOUND", "Wedding not found");
    return wedding;
  },

  async update(weddingId: string, input: UpdateWeddingInput) {
    const data = updateWeddingSchema.parse(input);
    return weddingRepository.update(weddingId, data);
  },
};
