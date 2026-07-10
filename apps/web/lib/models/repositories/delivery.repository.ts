import { db, DeliveryStatus, type Prisma } from "@wedding-card-planner/db";
import { assertTransition } from "@/lib/utils/delivery-fsm";

export const deliveryRepository = {
  create(data: Prisma.DeliveryCreateInput) {
    return db.delivery.create({ data });
  },

  createMany(deliveries: Prisma.DeliveryCreateManyInput[]) {
    return db.delivery.createMany({ data: deliveries });
  },

  findById(id: string) {
    return db.delivery.findUnique({
      where: { id },
      include: { guest: true, invitation: true, senderChannel: true },
    });
  },

  findByToken(token: string) {
    return db.delivery.findUnique({
      where: { token },
      include: { guest: true, invitation: true, wedding: true },
    });
  },

  listForWedding(weddingId: string) {
    return db.delivery.findMany({
      where: { weddingId },
      include: { guest: true, invitation: true },
      orderBy: { createdAt: "desc" },
    });
  },

  async updateStatus(id: string, to: DeliveryStatus, extra?: Prisma.DeliveryUpdateInput) {
    const current = await db.delivery.findUniqueOrThrow({ where: { id } });
    assertTransition(current.status, to);
    return db.delivery.update({
      where: { id },
      data: {
        status: to,
        ...extra,
        ...(to === "sent" || to === "user_confirmed_sent" ? { sentAt: new Date() } : {}),
        ...(to === "opened" ? { openedAt: new Date() } : {}),
      },
    });
  },

  update(id: string, data: Prisma.DeliveryUpdateInput) {
    return db.delivery.update({ where: { id }, data });
  },
};
