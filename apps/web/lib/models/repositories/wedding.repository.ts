import { db, type Prisma, WeddingMemberRole } from "@wedding-card-planner/db";

const DEFAULT_EVENTS = [
  { name: "Mehndi", sortOrder: 0 },
  { name: "Sangeet", sortOrder: 1 },
  { name: "Wedding", sortOrder: 2 },
  { name: "Reception", sortOrder: 3 },
];

const DEFAULT_CIRCLES = [
  { name: "Family", color: "#800020", sortOrder: 0 },
  { name: "Friends", color: "#cca730", sortOrder: 1 },
];

export const weddingRepository = {
  create(data: {
    slug: string;
    partner1: string;
    partner2: string;
    ownerId: string;
    date?: Date;
    themeId?: string;
  }) {
    return db.wedding.create({
      data: {
        slug: data.slug,
        partner1: data.partner1,
        partner2: data.partner2,
        ownerId: data.ownerId,
        date: data.date,
        themeId: data.themeId,
        members: { create: { userId: data.ownerId, role: WeddingMemberRole.OWNER } },
        events: { create: DEFAULT_EVENTS },
        guestCircles: { create: DEFAULT_CIRCLES },
      },
      include: { events: true, guestCircles: true },
    });
  },

  findById(id: string) {
    return db.wedding.findUnique({ where: { id } });
  },

  findBySlug(slug: string) {
    return db.wedding.findUnique({ where: { slug } });
  },

  slugExists(slug: string) {
    return db.wedding.findUnique({ where: { slug }, select: { id: true } });
  },

  listForUser(userId: string) {
    return db.wedding.findMany({
      where: { members: { some: { userId } } },
      orderBy: { createdAt: "desc" },
    });
  },

  findMember(weddingId: string, userId: string) {
    return db.weddingMember.findUnique({
      where: { weddingId_userId: { weddingId, userId } },
    });
  },

  update(id: string, data: Prisma.WeddingUpdateInput) {
    return db.wedding.update({ where: { id }, data });
  },
};
