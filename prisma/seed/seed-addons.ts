import { db } from "@/lib/db";

type SeedAddon = {
  namePl: string;
  nameEn?: string;
  descriptionPl?: string;
  descriptionEn?: string;
  // whole PLN, 0 = free
  price: number;
};

// The add-ons shown on the landing page
const addonsData: SeedAddon[] = [
  {
    namePl: "Fotobudka",
    nameEn: "Photo booth",
    descriptionPl: "Fotobudka z rekwizytami i wydrukiem zdjęć na miejscu",
    descriptionEn: "Photo booth with props and on-site prints",
    price: 1200,
  },
  {
    namePl: "Fontanny iskier",
    nameEn: "Stage sparks",
    descriptionPl: "Zimne ognie na pierwszy taniec lub wejście pary",
    descriptionEn: "Cold sparks for the first dance or the couple's entrance",
    price: 800,
  },
  {
    namePl: "Wokalista na żywo",
    nameEn: "Live vocalist",
    descriptionPl: "Występ wokalisty w trakcie wieczoru",
    descriptionEn: "A singer performing during the evening",
    price: 1500,
  },
  {
    namePl: "Saksofonista",
    nameEn: "Saxophonist",
    descriptionPl: "Saksofon na żywo do muzyki z konsoli",
    descriptionEn: "Live saxophone over the DJ's music",
    price: 1400,
  },
  {
    namePl: "Napis LOVE",
    nameEn: "Love Sign",
    descriptionPl: "Podświetlany napis LOVE na salę",
    descriptionEn: "An illuminated LOVE sign for the venue",
    price: 400,
  },
  {
    namePl: "Ciężki dym",
    nameEn: "Low Fog",
    descriptionPl: "Efekt tańca w chmurach na pierwszy taniec",
    descriptionEn: "The dancing-on-clouds effect for the first dance",
    price: 600,
  },
  {
    namePl: "Konfetti",
    nameEn: "Confetti",
    descriptionPl: "Wystrzał konfetti w wybranym momencie",
    descriptionEn: "A confetti blast at the moment you choose",
    price: 300,
  },
  {
    namePl: "Dodatkowy DJ",
    nameEn: "Extra DJ",
    descriptionPl: "Drugi DJ na zmianę lub na osobną strefę",
    descriptionEn: "A second DJ to take turns or play in a separate area",
    price: 2000,
  },
  {
    namePl: "Neon na zamówienie",
    nameEn: "Custom Neon",
    descriptionPl: "Neon z imionami pary lub własnym napisem",
    descriptionEn: "A neon sign with the couple's names or your own text",
    price: 900,
  },
];

export async function seedAddons() {
  // only the local database, or any database when it is the demo (NEXT_PUBLIC_DEMO_MODE)
  if (
    !process.env.DATABASE_URL?.includes("localhost") &&
    process.env.NEXT_PUBLIC_DEMO_MODE !== "true"
  ) {
    throw new Error("Seeds run only on localhost or in the demo");
  }

  // an add-on used by an event can't be deleted (onDelete: Restrict), so the links go first
  await db.eventAddons.deleteMany();
  await db.addon.deleteMany();

  const { count } = await db.addon.createMany({ data: addonsData });

  console.log(`Seeded ${count} add-ons`);
}

seedAddons()
  .then(async () => {
    await db.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await db.$disconnect();
    process.exit(1);
  });
