import { prisma } from "@wedding-card-planner/db";

export type TemplateConfig = {
  colors: { primary: string; background: string; accent: string };
  allowedColors: string[];
};

export type TemplateDTO = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  previewUrl: string;
  config: TemplateConfig;
};

type TemplateRow = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  previewUrl: string;
  configJson: unknown;
};

function toDTO(t: TemplateRow): TemplateDTO {
  return {
    id: t.id,
    slug: t.slug,
    name: t.name,
    description: t.description,
    previewUrl: t.previewUrl,
    config: t.configJson as TemplateConfig,
  };
}

export const InvitationTemplateRepository = {
  async list(): Promise<TemplateDTO[]> {
    const templates = await prisma.invitationTemplate.findMany({
      orderBy: { slug: "asc" },
    });
    return templates.map(toDTO);
  },

  async findById(id: string): Promise<TemplateDTO | null> {
    const template = await prisma.invitationTemplate.findUnique({ where: { id } });
    return template ? toDTO(template) : null;
  },
};
