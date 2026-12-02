import { StatusBadge } from "@/components/admin/shared/statusBadge";
import { Avatar, AvatarFallback } from "@/components/ui/shadcn/avatar";
import { Badge } from "@/components/ui/shadcn/badge";
import { buttonVariants } from "@/components/ui/shadcn/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/shadcn/card";
import { getClientDetails } from "@/data/clients";
import { Link } from "@/i18n/navigation";
import { createInitials, getRelevantEvent } from "@/lib/utils";
import { CalendarIcon, ClockIcon, EditIcon, Trash2Icon } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";
import { DeleteDialog } from "./deleteDialog";

type ClientHeaderProps = {
  fetchedData: NonNullable<Awaited<ReturnType<typeof getClientDetails>>>;
};

export async function ClientHeader({ fetchedData }: ClientHeaderProps) {
  const format = await getFormatter();
  const t = await getTranslations("Admin.Clients.Form");
  const tHeader = await getTranslations("Admin.Clients.Details.header");
  const { id, name, clientType, createdAt, updatedAt, events } = fetchedData;

  const clientInfo = [
    { icon: <CalendarIcon size={15} />, label: tHeader("created"), content: createdAt },
    { icon: <ClockIcon size={15} />, label: tHeader("lastEdited"), content: updatedAt },
  ];

  return (
    <Card size="md">
      <div className="flex flex-col gap-5">
        <CardHeader className="flex flex-row items-center gap-4">
          <Avatar size="xl">
            <AvatarFallback>{createInitials(name)}</AvatarFallback>
          </Avatar>
          <div className="flex h-full flex-col justify-between">
            <h1 className="mb-2 font-serif text-[30px]/none lg:text-[34px]/none">{name}</h1>
            <div className="flex flex-row flex-wrap items-center gap-3">
              <Badge
                variant="outline"
                className="text-muted-foreground border-border-strong rounded-md px-3 text-xs font-semibold tracking-widest uppercase"
              >
                {t(`clientType.options.${clientType}.title`)}
              </Badge>
              <StatusBadge status={getRelevantEvent(events)?.status ?? "New"} />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <dl className="flex flex-row flex-wrap justify-start gap-x-4 gap-y-2">
            {clientInfo.map(({ icon, label, content }, index) => {
              return (
                <div
                  key={index}
                  className="text-muted-foreground flex flex-row flex-wrap gap-2 text-[13px]"
                >
                  <dt className="text-popover-foreground flex flex-row items-center gap-2">
                    {icon}
                    {label}
                  </dt>
                  <dd>
                    {format.dateTime(content, {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </dd>
                </div>
              );
            })}
          </dl>
        </CardContent>
      </div>
      <CardFooter className="mx-(--card-spacing) gap-3 border-t px-0 pt-5 sm:justify-between">
        <Link
          href={{ pathname: "/admin/clients/[clientId]/edit", params: { clientId: id } }}
          className={buttonVariants({
            variant: "default",
            size: "sm",
            className: "flex-1 sm:flex-none",
          })}
        >
          <EditIcon />
          {tHeader("edit")}
        </Link>
        <DeleteDialog
          clientId={id}
          label={
            <>
              <Trash2Icon />
              {tHeader("delete")}
            </>
          }
        />
      </CardFooter>
    </Card>
  );
}
