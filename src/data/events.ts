import { adminCheck } from "@/lib/auth-helpers";
import { db } from "@/lib/db";
import { dateFormatter } from "@/lib/utils";
import "server-only";
import { Prisma } from "../../generated";

function checkEventsWhere(query?: string): Prisma.EventWhereInput {
  if (query)
    return {
      OR: [
        { name: { contains: query, mode: "insensitive" } },
        { place: { contains: query, mode: "insensitive" } },
        { address: { contains: query, mode: "insensitive" } },
        { client: { name: { contains: query, mode: "insensitive" } } },
      ],
    };

  return {};
}

export async function getPaginatedEvents(limit: number, page: number, query?: string) {
  await adminCheck();

  const rowsToSkip = (page - 1) * limit;

  const events = await db.event.findMany({
    where: checkEventsWhere(query),
    include: {
      client: { select: { name: true } },
      package: { select: { namePl: true, nameEn: true } },
    },
    omit: {
      message: true,
      updatedAt: true,
      createdAt: true,
    },
    orderBy: { date: "desc" },
    take: limit,
    skip: rowsToSkip,
  });

  return events;
}

export async function getCountEvents(query?: string) {
  await adminCheck();
  return db.event.count({ where: checkEventsWhere(query) });
}

export async function getEventDetails(eventId: string) {
  await adminCheck();

  return await db.event.findUnique({
    where: { id: eventId },
    include: {
      client: { select: { id: true, name: true, clientType: true, email: true, phone: true } },
      wedding: true,
      package: { select: { namePl: true, nameEn: true, descriptionPl: true, descriptionEn: true } },
      contract: { select: { id: true, number: true, contractNumber: true, createdAt: true } },
      playlist: { select: { id: true, _count: { select: { songs: true } } } },
      eventAddons: {
        select: { id: true, price: true, addon: { select: { namePl: true, nameEn: true } } },
        orderBy: { addon: { createdAt: "asc" } },
      },
    },
  });
}

export type EventDetails = NonNullable<Awaited<ReturnType<typeof getEventDetails>>>;

export async function getEventToEdit(eventId: string) {
  await adminCheck();

  return db.event.findUnique({
    where: { id: eventId },
    include: {
      wedding: true,
      client: { select: { id: true, name: true } },
      eventAddons: { select: { addonId: true } },
    },
  });
}

export type EventToEdit = NonNullable<Awaited<ReturnType<typeof getEventToEdit>>>;

// Public (landing inquiry form): no admin check on purpose – it only answers free / busy,
// never returns event details.
export async function isDateAvailable(date: Date) {
  const { eventDate } = dateFormatter(date);

  const existingEvent = await db.event.findFirst({
    where: { date: eventDate, status: { not: "Cancelled" } },
    select: { id: true },
  });

  return !existingEvent;
}
