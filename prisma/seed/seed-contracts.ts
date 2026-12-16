import { db } from "@/lib/db";

export async function seedContracts() {
  const allEvents = await db.event.findMany({ select: { id: true, clientId: true } });

  // The first 3 clients with events get no contracts, so the "create contract" form has data
  const clientsWithoutContract = [...new Set(allEvents.map((event) => event.clientId))].slice(0, 3);
  const events = allEvents.filter((event) => !clientsWithoutContract.includes(event.clientId));

  const statuses = ["Draft", "Sent", "Signed", "Accepted", "Cancelled"] as const;

  const mappedId = events.map((_, index) => {
    return { eventId: events[index].id, status: statuses[index % statuses.length] };
  });

  await db.$executeRaw`TRUNCATE TABLE "contract" RESTART IDENTITY`;

  const { count } = await db.contract.createMany({ data: mappedId });

  await db.$executeRaw`
  UPDATE "contract"
  SET "contractNumber" = 'NC/' || EXTRACT(YEAR FROM "createdAt") || '/' || LPAD("number"::text, 4, '0')
`;

  console.log(
    `Seeded ${count} contracts (${clientsWithoutContract.length} clients left without one)`,
  );
}
