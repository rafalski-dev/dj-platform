"use client";

import { Calendar } from "@/components/ui/shadcn/calendar";
import { Card, CardContent } from "@/components/ui/shadcn/card";
import { buttonVariants } from "@/components/ui/shadcn/button";
import { GeneralCardHeader } from "@/components/admin/shared/generalCardHeader";
import { StatusBadge } from "@/components/admin/shared/statusBadge";
import { EmptyState } from "@/components/admin/shared/emptyState";
import { Link } from "@/i18n/navigation";
import type { CalendarEvent } from "@/data/home";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import {
  CalendarDaysIcon,
  ChevronRightIcon,
  ClockIcon,
  MapPinIcon,
  MapIcon,
  UsersIcon,
} from "lucide-react";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { enUS, pl } from "react-day-picker/locale";

// "2026-06-14" -> 14 June at local midnight, the way the calendar counts days
function toLocalDate(day: string) {
  const [year, month, date] = day.split("-").map(Number);
  return new Date(year, month - 1, date);
}

export function HomeCalendar({ events }: { events: CalendarEvent[] }) {
  const t = useTranslations("Admin.Home.calendar");
  const formatter = useFormatter();
  const locale = useLocale();
  const [selectedDay, setSelectedDay] = useState<Date>(new Date());

  const daysWith = (statuses: CalendarEvent["status"][]) =>
    events
      .filter((event) => statuses.includes(event.status))
      .map((event) => toLocalDate(event.day));

  const selectedKey = format(selectedDay, "yyyy-MM-dd");
  const dayEvents = events.filter((event) => event.day === selectedKey);

  return (
    <Card size="md">
      <GeneralCardHeader title={t("title")} icon={<CalendarDaysIcon />} />
      <CardContent className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
        <Calendar
          mode="single"
          required
          locale={locale === "pl" ? pl : enUS}
          selected={selectedDay}
          onSelect={setSelectedDay}
          fixedWeeks
          className="w-full p-0 [--cell-size:--spacing(10)]"
          modifiers={{
            booked: daysWith(["Active", "Completed"]),
            pending: daysWith(["Pending"]),
            cancelled: daysWith(["Cancelled"]),
          }}
          modifiersClassNames={{
            booked: "[&_button]:bg-primary/15 [&_button]:text-primary [&_button]:font-semibold",
            pending: "[&_button]:bg-warning/10 [&_button]:text-warning",
            cancelled: "[&_button]:text-muted-foreground/50 [&_button]:line-through",
          }}
          classNames={{
            root: "w-full",
            outside: "[&_button]:text-muted-foreground/30",
          }}
        />

        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-popover-foreground text-sm first-letter:uppercase">
            {formatter.dateTime(selectedDay, { dateStyle: "full" })}
          </p>

          {dayEvents.length === 0 ? (
            <EmptyState title={t("noEvents")} description={t("noEventsDescription")} />
          ) : (
            <ul className="flex flex-col gap-3">
              {dayEvents.map((event) => (
                <CalendarEventCard key={event.id} event={event} />
              ))}
            </ul>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function CalendarEventCard({ event }: { event: CalendarEvent }) {
  const t = useTranslations("Admin");
  const formatter = useFormatter();
  const { id, name, type, altType, status, clientName, startsAt, endsAt, place, address } = event;

  const time = { hour: "2-digit", minute: "2-digit", hourCycle: "h23" } as const;
  const eventType = type === "Other" && altType ? altType : t(`Clients.list.eventTypes.${type}`);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([place, address].filter(Boolean).join(", "))}`;

  const details = [
    {
      icon: <ClockIcon />,
      label: t("Events.card.hours"),
      value:
        startsAt && endsAt
          ? `${formatter.dateTime(startsAt, time)} – ${formatter.dateTime(endsAt, time)}`
          : null,
    },
    {
      icon: <MapPinIcon />,
      label: t("Events.card.place"),
      value: address ? `${place}, ${address}` : place,
    },
    { icon: <UsersIcon />, label: t("Events.card.guests"), value: event.guestCount },
  ];

  return (
    <li className="flex flex-col gap-4 rounded-md border p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="text-accent-foreground text-xs font-semibold tracking-widest uppercase">
            {eventType}
          </span>
          <span className="text-gold-light text-[17px] font-semibold wrap-break-word">{name}</span>
          <span className="text-muted-foreground truncate text-[13px]">{clientName}</span>
        </div>
        <StatusBadge status={status} className="shrink-0" />
      </div>

      <dl className="flex flex-col gap-2 text-[13.5px]">
        {details.map(({ icon, label, value }) => (
          <div key={label} className="flex items-start gap-2.5">
            <dt className="text-popover-foreground mt-0.5 [&_svg]:size-4">
              {icon}
              <span className="sr-only">{label}</span>
            </dt>
            <dd className="text-foreground/85 min-w-0 wrap-break-word">
              {value ?? <span className="text-popover-foreground">{t("Events.card.notSet")}</span>}
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap gap-2">
        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: "outline", size: "xs" }),
            "text-accent-foreground",
          )}
        >
          <MapIcon />
          {t("Events.Details.dateAndPlace.openMap")}
        </a>
        <Link
          href={{ pathname: "/admin/events/[eventId]", params: { eventId: id } }}
          className={buttonVariants({ size: "xs" })}
        >
          {t("Home.calendar.details")}
          <ChevronRightIcon />
        </Link>
      </div>
    </li>
  );
}
