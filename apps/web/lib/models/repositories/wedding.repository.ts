import { prisma } from "@wedding-card-planner/db";
import { DEFAULT_CIRCLES } from "@/lib/validators/wedding.schema";

export type WeddingDTO = {
  id: string;
  slug: string;
  partner1: string;
  partner2: string;
  date: Date | null;
  themeId: string | null;
  ownerId: string;
};

const weddingSelect = {
  id: true,
  slug: true,
  partner1: true,
  partner2: true,
  date: true,
  themeId: true,
  ownerId: true,
} as const;

function slugify(partner1: string, partner2: string): string {
  return `${partner1}-and-${partner2}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const WeddingRepository = {
  async generateUniqueSlug(partner1: string, partner2: string): Promise<string> {
    const base = slugify(partner1, partner2) || "our-wedding";
    let candidate = base;
    for (let i = 2; ; i++) {
      const existing = await prisma.wedding.findUnique({
        where: { slug: candidate },
        select: { id: true },
      });
      if (!existing) return candidate;
      candidate = `${base}-${i}`;
    }
  },

  /** Creates the wedding with its default events and guest circles atomically. */
  async create(input: {
    slug: string;
    partner1: string;
    partner2: string;
    date?: Date;
    themeId?: string;
    ownerId: string;
    eventNames: string[];
  }): Promise<WeddingDTO> {
    return prisma.wedding.create({
      data: {
        slug: input.slug,
        partner1: input.partner1,
        partner2: input.partner2,
        date: input.date,
        themeId: input.themeId,
        ownerId: input.ownerId,
        events: {
          create: input.eventNames.map((name, sortOrder) => ({
            name,
            sortOrder,
          })),
        },
        circles: {
          create: DEFAULT_CIRCLES.map((name) => ({ name })),
        },
      },
      select: weddingSelect,
    });
  },

  async findBySlug(slug: string): Promise<WeddingDTO | null> {
    return prisma.wedding.findUnique({ where: { slug }, select: weddingSelect });
  },

  async listForUser(userId: string): Promise<WeddingDTO[]> {
    return prisma.wedding.findMany({
      where: {
        OR: [{ ownerId: userId }, { members: { some: { userId } } }],
      },
      orderBy: { createdAt: "desc" },
      select: weddingSelect,
    });
  },
};
