import { db } from "@/lib/db";
import { Prisma } from "../../generated";

// The package shown on the landing page (one for now – the demo shows the wide single card) – run before seed-events.ts (events find them by namePl)
const packagesData: Prisma.PackageCreateInput[] = [
  {
    namePl: "Classic",
    nameEn: "Classic",
    descriptionPl:
      "Dla kameralnych przyjęć, na których liczą się dobra muzyka, swobodna atmosfera i parkiet pełen gości.",
    descriptionEn: "Intimate events where great music and an easy atmosphere matter most.",
    featuresPl: [
      "Profesjonalne nagłośnienie sali",
      "Oświetlenie parkietu",
      "DJ i pełna oprawa muzyczna",
      "Prowadzenie imprezy",
      "Panel do planowania przyjęcia",
    ],
    featuresEn: [
      "Professional venue sound",
      "Dancefloor lighting",
      "Dj & full music coverage",
      "Hosting the event",
      "Online planning panel",
    ],
    isFeatured: false,
  },
];

async function seedPackages() {
  // only the local database, or any database when it is the demo (NEXT_PUBLIC_DEMO_MODE)
  if (
    !process.env.DATABASE_URL?.includes("localhost") &&
    process.env.NEXT_PUBLIC_DEMO_MODE !== "true"
  ) {
    throw new Error("Seeds run only on localhost or in the demo");
  }

  // a package used by an event can't be deleted (onDelete: Restrict), so the links go first
  await db.event.updateMany({ data: { packageId: null } });
  await db.package.deleteMany();

  // one by one, so createdAt keeps the order of the cards
  for (const data of packagesData) {
    await db.package.create({ data });
  }

  console.log(`Seeded ${packagesData.length} packages`);
}

seedPackages()
  .then(async () => {
    await db.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await db.$disconnect();
    process.exit(1);
  });
