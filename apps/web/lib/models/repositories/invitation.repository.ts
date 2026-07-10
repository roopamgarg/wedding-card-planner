import { db, type Prisma } from "@wedding-card-planner/db";

export const invitationRepository = {
  listTemplates() {
    return db.invitationTemplate.findMany({
      where: { isActive: true },
      orderBy: { name: "asc" },
    });
  },

  findTemplateById(id: string) {
    return db.invitationTemplate.findUnique({ where: { id } });
  },

  create(
    weddingId: string,
    data: {
      name: string;
      contentJson: Prisma.InputJsonValue;
      templateId: string;
    },
  ) {
    return db.invitation.create({
      data: {
        weddingId,
        name: data.name,
        contentJson: data.contentJson,
        templateId: data.templateId,
      },
    });
  },

  findById(id: string) {
    return db.invitation.findUnique({
      where: { id },
      include: { template: true },
    });
  },

  findByWeddingAndTemplate(weddingId: string, templateId: string) {
    return db.invitation.findFirst({
      where: { weddingId, templateId },
      include: { template: true },
    });
  },

  listForWedding(weddingId: string) {
    return db.invitation.findMany({
      where: { weddingId },
      include: { template: true },
      orderBy: { createdAt: "desc" },
    });
  },

  update(id: string, data: Prisma.InvitationUpdateInput) {
    return db.invitation.update({ where: { id }, data });
  },

  delete(id: string) {
    return db.invitation.delete({ where: { id } });
  },
};
