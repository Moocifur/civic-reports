import { prisma } from "../src/lib/prisma";

const categories = [
  { slug: "pothole", nameEn: "Pothole", nameEs: "Bache" },
  { slug: "graffiti", nameEn: "Graffiti", nameEs: "Grafiti" },
  { slug: "streetlight", nameEn: "Broken streetlight", nameEs: "Farola descompuesta" },
  { slug: "illegal-dumping", nameEn: "Illegal dumping", nameEs: "Vertido ilegal" },
];

async function main() {
  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: { nameEn: category.nameEn, nameEs: category.nameEs },
      create: category,
    });
  }
  console.log(`Seeded ${categories.length} categories`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });