import { PrismaClient } from "@prisma/client";
import { CATEGORIES } from "../src/data/categories";
import { SERVICES } from "../src/data/services";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding SevaGuide categories...");
  for (const cat of CATEGORIES) {
    await prisma.category.upsert({
      where: { id: cat.id },
      update: {
        slug: cat.slug,
        labelEn: cat.label.en,
        labelKn: cat.label.kn,
        descEn: cat.description.en,
        descKn: cat.description.kn,
        icon: cat.icon,
        color: cat.color,
        isFeatured: cat.isFeatured,
        order: cat.order,
        group: cat.group,
        kind: cat.kind,
        departmentEn: cat.department?.en ?? null,
        departmentKn: cat.department?.kn ?? null,
      },
      create: {
        id: cat.id,
        slug: cat.slug,
        labelEn: cat.label.en,
        labelKn: cat.label.kn,
        descEn: cat.description.en,
        descKn: cat.description.kn,
        icon: cat.icon,
        color: cat.color,
        isFeatured: cat.isFeatured,
        order: cat.order,
        group: cat.group,
        kind: cat.kind,
        departmentEn: cat.department?.en ?? null,
        departmentKn: cat.department?.kn ?? null,
      },
    });
  }
  console.log(`Seeded ${CATEGORIES.length} categories.`);

  console.log("Seeding SevaGuide services...");
  for (const svc of SERVICES) {
    await prisma.governmentService.upsert({
      where: { slug: svc.slug },
      update: {
        categoryId: svc.category,
        titleEn: svc.title.en,
        titleKn: svc.title.kn,
        shortDescEn: svc.shortDescription.en,
        shortDescKn: svc.shortDescription.kn,
        fullDescEn: svc.fullDescription.en,
        fullDescKn: svc.fullDescription.kn,
        eligibility: svc.eligibility as unknown as object,
        documents: svc.documents as unknown as object,
        applicationSteps: svc.applicationSteps as unknown as object,
        tagsEn: svc.tags.en,
        tagsKn: svc.tags.kn,
        officialPortalUrl: svc.officialPortalUrl,
        officialPortalNameEn: svc.officialPortalName.en,
        officialPortalNameKn: svc.officialPortalName.kn,
        sourceNameEn: svc.source.name.en,
        sourceNameKn: svc.source.name.kn,
        sourceUrl: svc.source.url,
        lastVerifiedDate: new Date(svc.lastVerifiedDate),
        isVerified: svc.isVerified,
        isFeatured: svc.isFeatured,
      },
      create: {
        id: svc.id,
        slug: svc.slug,
        categoryId: svc.category,
        titleEn: svc.title.en,
        titleKn: svc.title.kn,
        shortDescEn: svc.shortDescription.en,
        shortDescKn: svc.shortDescription.kn,
        fullDescEn: svc.fullDescription.en,
        fullDescKn: svc.fullDescription.kn,
        eligibility: svc.eligibility as unknown as object,
        documents: svc.documents as unknown as object,
        applicationSteps: svc.applicationSteps as unknown as object,
        tagsEn: svc.tags.en,
        tagsKn: svc.tags.kn,
        officialPortalUrl: svc.officialPortalUrl,
        officialPortalNameEn: svc.officialPortalName.en,
        officialPortalNameKn: svc.officialPortalName.kn,
        sourceNameEn: svc.source.name.en,
        sourceNameKn: svc.source.name.kn,
        sourceUrl: svc.source.url,
        lastVerifiedDate: new Date(svc.lastVerifiedDate),
        isVerified: svc.isVerified,
        isFeatured: svc.isFeatured,
      },
    });
  }
  console.log(`Seeded ${SERVICES.length} services.`);
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
