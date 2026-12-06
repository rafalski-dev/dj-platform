import { db } from "@/lib/db";
import { EventStatus, EventType, Prisma, WeddingKind } from "../../generated";
import { dateFormatter } from "@/lib/utils";

type SeedWedding = {
  bride: string;
  groom: string;
  brideWitness: string;
  groomWitness: string;
  weddingKind: WeddingKind;
  ceremonyTime?: string;
  ceremonyPlace?: string;
  ceremonyAddress?: string;
};

type SeedEvent = {
  clientName: string;
  date: string;
  startTime: string;
  endTime: string;
  place: string;
  address: string;
  name: string;
  guestCount?: number;
  message?: string;
  wedding?: SeedWedding;
  type: EventType;
  status?: EventStatus;
  // Polish name from seed-packages.ts – run that seed first
  packageName: string;
  // Polish names from seed-addons.ts – run that seed first
  addons: string[];
};

const eventsData: SeedEvent[] = [
  {
    clientName: "Monika Rusin",
    date: "2026-12-12",
    startTime: "15:00",
    endTime: "03:00",
    place: "Zajazd pod gruszą",
    address: "Wieliczka",
    name: "Wesele Moniki & Adama",
    guestCount: 150,
    wedding: {
      bride: "Monika Rusin",
      groom: "Jakub Domański",
      brideWitness: "Anna Rusin",
      groomWitness: "Tomasz Domański",
      weddingKind: WeddingKind.Church,
      ceremonyTime: "14:00",
      ceremonyPlace: "Parafia św. Klemensa",
      ceremonyAddress: "ul. Kościelna 1, Wieliczka",
    },
    type: EventType.Wedding,
    packageName: "Classic",
    addons: ["Fotobudka", "Ciężki dym"],
  },
  {
    clientName: "Magdalena Adamczyk",
    date: "2026-05-23",
    startTime: "16:00",
    endTime: "04:00",
    place: "Dwór Pod Lipami",
    address: "Niepołomice",
    name: "Wesele Magdaleny & Piotra",
    guestCount: 130,
    message: "Pierwszy taniec: walc angielski. Oczepiny o północy.",
    wedding: {
      bride: "Magdalena Adamczyk",
      groom: "Piotr Lewandowski",
      brideWitness: "Karolina Adamczyk",
      groomWitness: "Paweł Lewandowski",
      weddingKind: WeddingKind.Civil,
      ceremonyTime: "15:00",
      ceremonyPlace: "Urząd Stanu Cywilnego",
      ceremonyAddress: "Plac Zwycięstwa 13, Niepołomice",
    },
    type: EventType.Wedding,
    status: EventStatus.Completed,
    packageName: "Classic",
    addons: ["Ciężki dym", "Fontanny iskier", "Napis LOVE"],
  },
  {
    clientName: "Katarzyna Zając",
    date: "2026-06-20",
    startTime: "17:00",
    endTime: "03:00",
    place: "Stara Stodoła",
    address: "Zabierzów",
    name: "Wesele Katarzyny & Michała",
    guestCount: 90,
    wedding: {
      bride: "Katarzyna Zając",
      groom: "Michał Kowalczyk",
      brideWitness: "Aleksandra Zając",
      groomWitness: "Bartosz Kowalczyk",
      weddingKind: WeddingKind.Outdoor,
      ceremonyTime: "16:00",
    },
    type: EventType.Wedding,
    status: EventStatus.Completed,
    packageName: "Classic",
    addons: ["Fotobudka"],
  },
  {
    clientName: "Łukasz Górecki",
    date: "2026-07-18",
    startTime: "18:00",
    endTime: "00:00",
    place: "Restauracja Nad Stawem",
    address: "Skawina",
    name: "25. rocznica ślubu Góreckich",
    type: EventType.Anniversary,
    status: EventStatus.Completed,
    packageName: "Classic",
    addons: ["Saksofonista"],
  },
  {
    clientName: "Joanna Kaczmarek",
    date: "2026-08-29",
    startTime: "18:00",
    endTime: "02:00",
    place: "Klub Piwnica",
    address: "Kraków",
    name: "18. urodziny Oli",
    guestCount: 45,
    message: "Bez disco polo. Dużo muzyki z lat 2000.",
    type: EventType.Birthday_18,
    status: EventStatus.Completed,
    packageName: "Classic",
    addons: ["Fotobudka", "Konfetti"],
  },
  {
    clientName: "Miejski Ośrodek Kultury",
    date: "2026-09-05",
    startTime: "20:00",
    endTime: "23:30",
    place: "Rynek, scena plenerowa",
    address: "Myślenice",
    name: "Dni Miasta - scena taneczna",
    message: "Odwołane przez organizatora z powodu pogody.",
    type: EventType.Festival,
    status: EventStatus.Cancelled,
    packageName: "Classic",
    addons: [],
  },
  {
    clientName: "Panorama Group",
    date: "2026-09-11",
    startTime: "19:00",
    endTime: "01:00",
    place: "Hotel Panorama, sala bankietowa",
    address: "Kraków",
    name: "Jubileusz 10-lecia firmy",
    guestCount: 80,
    type: EventType.Corporate_Event,
    status: EventStatus.Completed,
    packageName: "Classic",
    addons: ["Neon na zamówienie", "Saksofonista"],
  },
  {
    clientName: "Młyn Events",
    date: "2026-11-06",
    startTime: "09:00",
    endTime: "17:00",
    place: "Centrum Konferencyjne Młyn",
    address: "Kraków",
    name: "Konferencja branżowa - oprawa muzyczna",
    message: "Potrzebne 2 mikrofony bezprzewodowe i nagłośnienie sali.",
    type: EventType.Conference,
    status: EventStatus.Active,
    packageName: "Classic",
    addons: [],
  },
  {
    clientName: "Alex Nowak",
    date: "2026-11-28",
    startTime: "20:00",
    endTime: "03:00",
    place: "Klub Piwnica",
    address: "Kraków",
    name: "Impreza andrzejkowa",
    guestCount: 60,
    type: EventType.Other,
    status: EventStatus.Active,
    packageName: "Classic",
    addons: ["Konfetti"],
  },
  {
    clientName: "Panorama Group",
    date: "2026-12-18",
    startTime: "18:00",
    endTime: "00:00",
    place: "Hotel Panorama, sala bankietowa",
    address: "Kraków",
    name: "Wigilia firmowa",
    guestCount: 120,
    message: "Pierwsza godzina tylko kolędy i muzyka w tle.",
    type: EventType.Corporate_Event,
    status: EventStatus.Active,
    packageName: "Classic",
    addons: ["Wokalista na żywo"],
  },
  {
    clientName: "Natalia Baran",
    date: "2027-01-23",
    startTime: "19:00",
    endTime: "04:00",
    place: "Dwór Pod Lipami",
    address: "Niepołomice",
    name: "Studniówka klas maturalnych",
    guestCount: 220,
    message: "Polonez o 19:30 - własne nagranie od szkoły.",
    type: EventType.Prom,
    status: EventStatus.Active,
    packageName: "Classic",
    addons: ["Fontanny iskier", "Konfetti"],
  },
  {
    clientName: "Aleksandra Kubiak",
    date: "2027-03-06",
    startTime: "18:00",
    endTime: "01:00",
    place: "Restauracja Nad Stawem",
    address: "Skawina",
    name: "18. urodziny Aleksandry",
    guestCount: 30,
    type: EventType.Birthday_18,
    packageName: "Classic",
    addons: ["Fotobudka"],
  },
  {
    clientName: "Zuzanna Michalska",
    date: "2027-06-19",
    startTime: "16:30",
    endTime: "04:00",
    place: "Stara Stodoła",
    address: "Zabierzów",
    name: "Wesele Zuzanny & Kacpra",
    guestCount: 140,
    wedding: {
      bride: "Zuzanna Michalska",
      groom: "Kacper Zieliński",
      brideWitness: "Natalia Michalska",
      groomWitness: "Filip Zieliński",
      weddingKind: WeddingKind.Church,
      ceremonyTime: "15:30",
      ceremonyPlace: "Parafia Narodzenia NMP",
      ceremonyAddress: "ul. Kościelna 2, Zabierzów",
    },
    type: EventType.Wedding,
    status: EventStatus.Active,
    packageName: "Classic",
    addons: ["Ciężki dym", "Fontanny iskier", "Fotobudka", "Wokalista na żywo"],
  },
  {
    clientName: "Agnieszka Wróbel",
    date: "2027-08-21",
    startTime: "16:00",
    endTime: "04:00",
    place: "Do ustalenia",
    address: "Kraków",
    name: "Wesele Agnieszki",
    wedding: {
      bride: "Agnieszka Wróbel",
      groom: "Dawid Kurek",
      brideWitness: "Marta Wróbel",
      groomWitness: "Rafał Kurek",
      weddingKind: WeddingKind.None,
    },
    type: EventType.Wedding,
    packageName: "Classic",
    addons: [],
  },
  {
    clientName: "Karolina Wieczorek",
    date: "2027-09-11",
    startTime: "16:00",
    endTime: "03:00",
    place: "Pałacyk Leśny",
    address: "Wieliczka",
    name: "Wesele Karoliny & Marcina",
    wedding: {
      bride: "Karolina Wieczorek",
      groom: "Marcin Pietrzak",
      brideWitness: "Julia Wieczorek",
      groomWitness: "Adam Pietrzak",
      weddingKind: WeddingKind.Church,
      ceremonyPlace: "Parafia św. Klemensa",
      ceremonyAddress: "ul. Kościelna 1, Wieliczka",
    },
    type: EventType.Wedding,
    status: EventStatus.Active,
    packageName: "Classic",
    addons: ["Ciężki dym", "Napis LOVE"],
  },
  {
    clientName: "Tomasz Nowicki",
    date: "2026-04-25",
    startTime: "16:00",
    endTime: "03:00",
    place: "Dwór Zieleniec",
    address: "Zielonki",
    name: "Wesele Tomasza & Ewy",
    guestCount: 110,
    wedding: {
      bride: "Ewa Malinowska",
      groom: "Tomasz Nowicki",
      brideWitness: "Marta Malinowska",
      groomWitness: "Krzysztof Nowicki",
      weddingKind: WeddingKind.Civil,
      ceremonyTime: "15:00",
      ceremonyPlace: "Urząd Stanu Cywilnego",
      ceremonyAddress: "ul. Krakowskie Przedmieście 116, Zielonki",
    },
    type: EventType.Wedding,
    status: EventStatus.Completed,
    packageName: "Classic",
    addons: ["Fotobudka", "Ciężki dym"],
  },
  {
    clientName: "Weronika Dudek",
    date: "2026-05-09",
    startTime: "18:00",
    endTime: "01:00",
    place: "Klub Forty",
    address: "Kraków",
    name: "18. urodziny Weroniki",
    guestCount: 50,
    type: EventType.Birthday_18,
    status: EventStatus.Completed,
    packageName: "Classic",
    addons: ["Konfetti"],
  },
  {
    clientName: "Michał Pawlak",
    date: "2026-06-06",
    startTime: "17:00",
    endTime: "04:00",
    place: "Pałac Goetz",
    address: "Brzesko",
    name: "Wesele Michała & Kingi",
    guestCount: 160,
    wedding: {
      bride: "Kinga Sowa",
      groom: "Michał Pawlak",
      brideWitness: "Dominika Sowa",
      groomWitness: "Łukasz Pawlak",
      weddingKind: WeddingKind.Outdoor,
      ceremonyTime: "16:00",
    },
    type: EventType.Wedding,
    status: EventStatus.Completed,
    packageName: "Classic",
    addons: ["Fontanny iskier", "Ciężki dym", "Saksofonista", "Neon na zamówienie"],
  },
  {
    clientName: "Sebastian Czarnecki",
    date: "2026-07-04",
    startTime: "19:00",
    endTime: "23:00",
    place: "Bulwary Wiślane, scena letnia",
    address: "Kraków",
    name: "Letni festiwal nad Wisłą",
    message: "Set 120-128 BPM, house i nu-disco.",
    type: EventType.Festival,
    status: EventStatus.Completed,
    packageName: "Classic",
    addons: ["Dodatkowy DJ"],
  },
  {
    clientName: "Julia Kołodziej",
    date: "2026-08-15",
    startTime: "16:00",
    endTime: "03:00",
    place: "Zajazd pod gruszą",
    address: "Wieliczka",
    name: "Wesele Julii & Szymona",
    guestCount: 95,
    wedding: {
      bride: "Julia Kołodziej",
      groom: "Szymon Sowa",
      brideWitness: "Paulina Kołodziej",
      groomWitness: "Wojciech Sowa",
      weddingKind: WeddingKind.Church,
      ceremonyTime: "15:00",
      ceremonyPlace: "Parafia św. Klemensa",
      ceremonyAddress: "ul. Kościelna 1, Wieliczka",
    },
    type: EventType.Wedding,
    status: EventStatus.Cancelled,
    message: "Para przełożyła ślub na kolejny rok.",
    packageName: "Classic",
    addons: ["Fotobudka"],
  },
  {
    clientName: "Anna Lewandowska",
    date: "2026-10-17",
    startTime: "19:00",
    endTime: "02:00",
    place: "Hotel Panorama, sala bankietowa",
    address: "Kraków",
    name: "40. urodziny Anny",
    guestCount: 70,
    type: EventType.Other,
    status: EventStatus.Active,
    packageName: "Classic",
    addons: ["Fotobudka", "Neon na zamówienie"],
  },
  {
    clientName: "TechConf Polska",
    date: "2026-10-24",
    startTime: "09:00",
    endTime: "16:00",
    place: "ICE Kraków, sala B",
    address: "Kraków",
    name: "TechConf Polska - oprawa muzyczna",
    message: "Muzyka w przerwach + intro prelegentów.",
    type: EventType.Conference,
    status: EventStatus.Active,
    packageName: "Classic",
    addons: [],
  },
  {
    clientName: "Mazur Logistics",
    date: "2026-11-14",
    startTime: "20:00",
    endTime: "02:00",
    place: "Restauracja Wierzynek",
    address: "Kraków",
    name: "Impreza firmowa Mazur Logistics",
    guestCount: 85,
    type: EventType.Corporate_Event,
    status: EventStatus.Active,
    packageName: "Classic",
    addons: ["Fotobudka", "Dodatkowy DJ"],
  },
  {
    clientName: "Martyna Krawczyk",
    date: "2027-01-16",
    startTime: "19:00",
    endTime: "04:00",
    place: "Pałacyk Leśny",
    address: "Wieliczka",
    name: "Studniówka II LO",
    guestCount: 180,
    type: EventType.Prom,
    status: EventStatus.Active,
    packageName: "Classic",
    addons: ["Fontanny iskier", "Konfetti", "Dodatkowy DJ"],
  },
  {
    clientName: "Magdalena Adamczyk",
    date: "2027-05-22",
    startTime: "18:00",
    endTime: "01:00",
    place: "Dwór Pod Lipami",
    address: "Niepołomice",
    name: "1. rocznica ślubu Magdaleny & Piotra",
    guestCount: 40,
    type: EventType.Anniversary,
    packageName: "Classic",
    addons: ["Saksofonista"],
  },
  {
    clientName: "Mateusz Król",
    date: "2027-05-29",
    startTime: "16:00",
    endTime: "04:00",
    place: "Do ustalenia",
    address: "Kraków",
    name: "Wesele Mateusza & Oliwii",
    wedding: {
      bride: "Oliwia Szymańska",
      groom: "Mateusz Król",
      brideWitness: "Klaudia Szymańska",
      groomWitness: "Jan Król",
      weddingKind: WeddingKind.None,
    },
    type: EventType.Wedding,
    packageName: "Classic",
    addons: [],
  },
  {
    clientName: "Emilia Kaczmarek",
    date: "2027-06-26",
    startTime: "16:00",
    endTime: "03:00",
    place: "Stara Stodoła",
    address: "Zabierzów",
    name: "Wesele Emilii & Adama",
    guestCount: 120,
    wedding: {
      bride: "Emilia Kaczmarek",
      groom: "Adam Wójcik",
      brideWitness: "Sara Kaczmarek",
      groomWitness: "Igor Wójcik",
      weddingKind: WeddingKind.Outdoor,
      ceremonyTime: "15:00",
    },
    type: EventType.Wedding,
    status: EventStatus.Active,
    packageName: "Classic",
    addons: ["Ciężki dym", "Fotobudka"],
  },
  {
    clientName: "Patrycja Sobczak",
    date: "2027-07-10",
    startTime: "18:00",
    endTime: "02:00",
    place: "Klub Piwnica",
    address: "Kraków",
    name: "18. urodziny Patrycji",
    guestCount: 40,
    type: EventType.Birthday_18,
    packageName: "Classic",
    addons: ["Konfetti"],
  },
  {
    clientName: "Adrian Jasiński",
    date: "2027-08-07",
    startTime: "17:00",
    endTime: "04:00",
    place: "Dwór Zieleniec",
    address: "Zielonki",
    name: "Wesele Adriana & Moniki",
    guestCount: 150,
    wedding: {
      bride: "Monika Lis",
      groom: "Adrian Jasiński",
      brideWitness: "Ewelina Lis",
      groomWitness: "Maciej Jasiński",
      weddingKind: WeddingKind.Church,
      ceremonyTime: "16:00",
      ceremonyPlace: "Parafia św. Antoniego",
      ceremonyAddress: "ul. Kościelna 4, Zielonki",
    },
    type: EventType.Wedding,
    status: EventStatus.Active,
    packageName: "Classic",
    addons: ["Ciężki dym", "Fontanny iskier", "Napis LOVE", "Fotobudka"],
  },
  {
    clientName: "Alicja Nowak",
    date: "2027-09-25",
    startTime: "18:00",
    endTime: "00:00",
    place: "Restauracja Nad Stawem",
    address: "Skawina",
    name: "30. rocznica ślubu Nowaków",
    type: EventType.Anniversary,
    packageName: "Classic",
    addons: [],
  },
  {
    clientName: "Weronika Sadowska",
    date: "2026-11-21",
    startTime: "16:00",
    endTime: "04:00",
    place: "Dwór Pod Lipami",
    address: "Niepołomice",
    name: "Wesele Weroniki & Kacpra",
    guestCount: 110,
    message: "Para przełożyła ślub na czerwiec 2027.",
    wedding: {
      bride: "Weronika Sadowska",
      groom: "Kacper Nowicki",
      brideWitness: "Iga Sadowska",
      groomWitness: "Hubert Nowicki",
      weddingKind: WeddingKind.Civil,
      ceremonyTime: "15:00",
      ceremonyPlace: "Urząd Stanu Cywilnego",
      ceremonyAddress: "Plac Zwycięstwa 13, Niepołomice",
    },
    type: EventType.Wedding,
    status: EventStatus.Cancelled,
    packageName: "Classic",
    addons: ["Ciężki dym"],
  },
  {
    clientName: "Weronika Sadowska",
    date: "2027-06-12",
    startTime: "16:00",
    endTime: "04:00",
    place: "Dwór Pod Lipami",
    address: "Niepołomice",
    name: "Wesele Weroniki & Kacpra",
    guestCount: 110,
    wedding: {
      bride: "Weronika Sadowska",
      groom: "Kacper Nowicki",
      brideWitness: "Iga Sadowska",
      groomWitness: "Hubert Nowicki",
      weddingKind: WeddingKind.Church,
      ceremonyTime: "15:00",
      ceremonyPlace: "Parafia św. Wawrzyńca",
      ceremonyAddress: "ul. Kościelna 3, Niepołomice",
    },
    type: EventType.Wedding,
    status: EventStatus.Active,
    packageName: "Classic",
    addons: ["Ciężki dym"],
  },
];

function toWeddingCreate(date: string, { ceremonyTime, ...wedding }: SeedWedding) {
  return {
    create: {
      ...wedding,
      ceremonyStartsAt: ceremonyTime
        ? dateFormatter(new Date(date), ceremonyTime).eventStartTime
        : null,
    },
  };
}

async function seedingEventsData() {
  // only the local database, or any database when it is the demo (NEXT_PUBLIC_DEMO_MODE)
  if (
    !process.env.DATABASE_URL?.includes("localhost") &&
    process.env.NEXT_PUBLIC_DEMO_MODE !== "true"
  ) {
    throw new Error("Seeds run only on localhost or in the demo");
  }

  const clients = await db.client.findMany({ select: { id: true, name: true } });
  const addons = await db.addon.findMany({ select: { id: true, namePl: true, price: true } });
  const packages = await db.package.findMany({ select: { id: true, namePl: true } });

  const eventsDataWithClientId: Prisma.EventUncheckedCreateInput[] = eventsData.map(
    ({
      clientName,
      date,
      startTime,
      endTime,
      wedding,
      packageName,
      addons: addonNames,
      ...event
    }) => {
      const client = clients.find((el) => el.name === clientName);

      if (!client) {
        throw new Error(`Client "${clientName}" not found`);
      }

      const eventPackage = packages.find((el) => el.namePl === packageName);

      if (!eventPackage) {
        throw new Error(`Package "${packageName}" not found – run seed-packages.ts first`);
      }

      const eventAddons = addonNames.map((name) => {
        const addon = addons.find((el) => el.namePl === name);

        if (!addon) {
          throw new Error(`Add-on "${name}" not found – run seed-addons.ts first`);
        }

        return { addonId: addon.id, price: addon.price };
      });

      const { eventDate, eventStartTime, eventEndTime } = dateFormatter(
        new Date(date),
        startTime,
        endTime,
      );

      return {
        ...event,
        date: eventDate,
        startsAt: eventStartTime,
        endsAt: eventEndTime,
        clientId: client.id,
        packageId: eventPackage.id,
        wedding: wedding && toWeddingCreate(date, wedding),
        playlist: { create: {} },
        eventAddons: { create: eventAddons },
      };
    },
  );

  await db.contract.deleteMany();
  await db.playlist.deleteMany();
  await db.event.deleteMany();

  // create (not createMany), because wedding details, playlist and add-ons are created as nested relations;
  // one by one – a single transaction times out on a remote database (Neon)
  const events = [];
  for (const data of eventsDataWithClientId) {
    events.push(await db.event.create({ data }));
  }

  console.log(`Created ${events.length} events`);
}

seedingEventsData()
  .then(async () => {
    await db.$disconnect();
  })
  .catch(async (err) => {
    console.error(err);
    await db.$disconnect();
    process.exit(1);
  });
