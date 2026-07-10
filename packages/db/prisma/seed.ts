import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const templates = [
  {
    name: "Royal Rose",
    slug: "royal-rose",
    previewUrl: "/reception_invite.png",
    configJson: {
      primaryColor: "#800020",
      accentColor: "#cca730",
      fontFamily: "Playfair Display",
    },
  },
  {
    name: "Marigold Minimalist",
    slug: "marigold-minimalist",
    previewUrl: "/haldi_invite.png",
    configJson: {
      primaryColor: "#C9A227",
      accentColor: "#800020",
      fontFamily: "Playfair Display",
    },
  },
  {
    name: "Emerald Royale",
    slug: "emerald-royale",
    previewUrl: "/sangeet_invite.png",
    configJson: {
      primaryColor: "#1B4D3E",
      accentColor: "#cca730",
      fontFamily: "Playfair Display",
    },
  },
  {
    name: "Urban Minimal",
    slug: "urban-minimal",
    previewUrl: "/hero_mockup_mobile.png",
    configJson: {
      primaryColor: "#232323",
      accentColor: "#800020",
      fontFamily: "Inter",
    },
  },
];

async function main() {
  for (const template of templates) {
    await prisma.invitationTemplate.upsert({
      where: { slug: template.slug },
      update: template,
      create: template,
    });
  }
  console.log(`Seeded ${templates.length} invitation templates`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
