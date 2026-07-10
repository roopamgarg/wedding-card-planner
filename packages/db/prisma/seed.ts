import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Template configJson constrains what the editor may change:
// `allowedColors` is the palette the couple can pick `primaryColor` from.
export const TEMPLATES = [
  {
    slug: "haldi",
    name: "Haldi Theme",
    description: "Warm ivory and yellow floral motif",
    previewUrl: "/haldi_invite.png",
    configJson: {
      colors: { primary: "#b8860b", background: "#fffbef", accent: "#e6b800" },
      allowedColors: ["#b8860b", "#e6b800", "#c9762b"],
    },
  },
  {
    slug: "sangeet",
    name: "Sangeet Theme",
    description: "Dark emerald and gold luxury",
    previewUrl: "/sangeet_invite.png",
    configJson: {
      colors: { primary: "#0f5132", background: "#f4f9f4", accent: "#C9A227" },
      allowedColors: ["#0f5132", "#1a7a4a", "#C9A227"],
    },
  },
  {
    slug: "wedding",
    name: "Wedding Theme",
    description: "Ivory floral with classical arches",
    previewUrl: "/wedding_invite.png",
    configJson: {
      colors: { primary: "#800020", background: "#fbf9f5", accent: "#cca730" },
      allowedColors: ["#800020", "#570013", "#af2b3e"],
    },
  },
  {
    slug: "reception",
    name: "Reception Theme",
    description: "Deep burgundy and gold heritage",
    previewUrl: "/reception_invite.png",
    configJson: {
      colors: { primary: "#570013", background: "#fdf7f2", accent: "#C9A227" },
      allowedColors: ["#570013", "#800020", "#C9A227"],
    },
  },
];

export async function seedTemplates(client: PrismaClient) {
  for (const template of TEMPLATES) {
    await client.invitationTemplate.upsert({
      where: { slug: template.slug },
      create: template,
      update: {
        name: template.name,
        description: template.description,
        previewUrl: template.previewUrl,
        configJson: template.configJson,
      },
    });
  }
}

async function main() {
  await seedTemplates(prisma);
  console.log(`Seeded ${TEMPLATES.length} invitation templates`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
