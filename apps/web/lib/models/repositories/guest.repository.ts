import { db, type Prisma } from "@wedding-card-planner/db";

type GuestInput = {
  name: string;
  email?: string;
  phone?: string;
  notes?: string;
  circleId?: string;
};

export const guestRepository = {
  create(weddingId: string, data: GuestInput) {
    return db.guest.create({ data: { ...data, weddingId } });
  },

  createMany(weddingId: string, guests: GuestInput[]) {
    return db.guest.createMany({
      data: guests.map((g) => ({ ...g, weddingId })),
    });
  },

  findById(id: string) {
    return db.guest.findUnique({
      where: { id },
      include: { eventAccess: true, circle: true },
    });
  },

  findByInviteToken(inviteToken: string) {
    return db.guest.findUnique({
      where: { inviteToken },
      include: { wedding: true },
    });
  },

  listEventAccess(guestId: string) {
    return db.guestEventAccess.findMany({
      where: { guestId },
      include: { event: true },
    });
  },

  listForWedding(weddingId: string) {
    return db.guest.findMany({
      where: { weddingId },
      include: { circle: true, eventAccess: true },
      orderBy: { name: "asc" },
    });
  },

  update(id: string, data: Prisma.GuestUpdateInput) {
    return db.guest.update({ where: { id }, data });
  },

  delete(id: string) {
    return db.guest.delete({ where: { id } });
  },

  createCircle(weddingId: string, data: Prisma.GuestCircleCreateWithoutWeddingInput) {
    return db.guestCircle.create({ data: { ...data, weddingId } });
  },

  listCircles(weddingId: string) {
    return db.guestCircle.findMany({
      where: { weddingId },
      orderBy: { sortOrder: "asc" },
      include: { _count: { select: { guests: true } } },
    });
  },

  toggleEventAccess(guestId: string, eventId: string, hasAccess: boolean) {
    return db.guestEventAccess.upsert({
      where: { guestId_eventId: { guestId, eventId } },
      create: { guestId, eventId, hasAccess },
      update: { hasAccess },
    });
  },

  listEventAccessForWedding(weddingId: string) {
    return db.guestEventAccess.findMany({
      where: { guest: { weddingId } },
      include: { guest: true, event: true },
    });
  },
};
