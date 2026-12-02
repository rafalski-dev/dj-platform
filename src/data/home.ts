import "server-only";

import { adminCheck } from "@/lib/auth-helpers";
import { db } from "@/lib/db";
import { getStartOfToday } from "@/lib/utils";

export async function getHomeStats() {
  await adminCheck();
  const today = getStartOfToday();
  const in30Days = new Date(today);
  in30Days.setDate(today.getDate() + 30);

  const [contracts, pending, activeWithoutContract, activeWithoutPlaylist] = await Promise.all([
    db.contract.count(),
    db.event.count({ where: { status: "Pending", date: { gte: today } } }),
    db.event.count({
      where: { status: "Active", contract: null, date: { gte: today } },
    }),
    db.event.count({
      where: {
        status: "Active",
        playlist: null,
        date: { gte: today, lt: in30Days },
      },
    }),
  ]);

  return { contracts, pending, activeWithoutContract, activeWithoutPlaylist };
}

// every event for the home calendar – a DJ has a few hundred at most, so the calendar
// switches months on the client without asking the server again
export async function getCalendarEvents() {
  await adminCheck();

  const events = await db.event.findMany({
    where: { status: { not: "Archived" } },
    select: {
      id: true,
      name: true,
      type: true,
      altType: true,
      date: true,
      startsAt: true,
      endsAt: true,
      place: true,
      address: true,
      guestCount: true,
      status: true,
      client: { select: { name: true } },
    },
    orderBy: { date: "asc" },
  });

  // the date column has no time, so "yyyy-MM-dd" keeps the day from shifting between time zones
  return events.map(({ date, client, ...event }) => ({
    ...event,
    day: date.toISOString().slice(0, 10),
    clientName: client.name,
  }));
}

export type CalendarEvent = Awaited<ReturnType<typeof getCalendarEvents>>[number];
