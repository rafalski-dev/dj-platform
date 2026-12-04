import { db } from "@/lib/db";
import { Prisma } from "../../generated";

// The packages shown on the landing page – run before seed-events.ts (events find them by namePl)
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
  {
    namePl: "Premium",
    nameEn: "Premium",
    descriptionPl:
      "Kompleksowa oprawa przyjęcia — od pierwszego powitania aż po ostatni utwór na parkiecie.",
    descriptionEn: "Complete coverage of the event — from the welcome to the last dance.",
    featuresPl: [
      "Profesjonalne nagłośnienie sali",
      "Oświetlenie parkietu",
      "DJ i pełna oprawa muzyczna",
      "Prowadzenie imprezy",
      "Panel do planowania przyjęcia",
      "Oprawa wejścia Pary Młodej",
      "Szeroki wachlarz zabaw i atrakcji",
      "Efekty dźwiękowe, świetlne i dymne",
      "Spersonalizowane życzenia i dedykacje",
      "Pełna personalizacja imprezy",
    ],
    featuresEn: [
      "Professional venue sound",
      "Dancefloor lighting",
      "Dj & full music coverage",
      "Hosting the event",
      "Online planning panel",
      "Grand entrance fanfare",
      "Wide range of games and entertainment",
      "Special sound, lighting and fog effects",
      "Custom wishes and dedications",
      "Full event personalization",
    ],
    isFeatured: true,
  },
  {
    namePl: "Signature",
    nameEn: "Signature",
    descriptionPl:
      "Indywidualna oprawa dopracowana do potrzeb klienta — z muzyką na żywo i scenografią świetlną.",
    descriptionEn:
      "A full production perfected in every detail — with live musicians and a light-stage design.",
    featuresPl: [
      "Profesjonalne nagłośnienie sali",
      "Oświetlenie parkietu",
      "DJ i pełna oprawa muzyczna",
      "Prowadzenie imprezy",
      "Panel do planowania przyjęcia",
      "Oprawa wejścia Pary Młodej",
      "Szeroki wachlarz zabaw i atrakcji",
      "Efekty dźwiękowe, świetlne i dymne",
      "Spersonalizowane życzenia i dedykacje",
      "Pełna personalizacja imprezy",
      "Muzyka oraz śpiew na żywo",
      "Napis LED",
      "Ciężki dym do pierwszego tańca",
      "Obsługa imprezy w wielu językach",
      "Dwa sety DJ-skie — różne style",
    ],
    featuresEn: [
      "Professional venue sound",
      "Dancefloor lighting",
      "Dj & full music coverage",
      "Hosting the event",
      "Online planning panel",
      "Grand entrance fanfare",
      "Wide range of games and entertainment",
      "Special sound, lighting and fog effects",
      "Custom wishes and dedications",
      "Full event personalization",
      "Live music or vocals",
      "LED sign or venue mapping",
      "Low fog for the first dance",
      "Multilingual event support",
      "Dual DJ sets — different styles",
    ],
    isFeatured: false,
  },
];

async function seedPackages() {
  if (!process.env.DATABASE_URL?.includes("localhost")) {
    throw new Error("Process can't be run on production");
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
