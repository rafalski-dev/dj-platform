import { GeneralCardHeader } from "@/components/admin/shared/generalCardHeader";
import { Badge } from "@/components/ui/shadcn/badge";
import { Card, CardContent } from "@/components/ui/shadcn/card";
import type { EventDetails } from "@/data/events";
import { Music2Icon } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { getAddonName } from "@/lib/addons";
import { getPackageTexts } from "@/lib/packages";

const headingStyles = "text-accent-foreground mb-2 font-sans text-[13px] font-semibold uppercase";

export async function EventPackage({ fetchedData }: { fetchedData: EventDetails }) {
  const [t, locale] = await Promise.all([getTranslations("Admin.Events"), getLocale()]);
  const { package: eventPackage, eventAddons, message } = fetchedData;
  const packageTexts = eventPackage && getPackageTexts(eventPackage, locale);

  return (
    <Card size="md">
      <GeneralCardHeader title={t("Details.package.title")} />
      <CardContent className="flex flex-col gap-5">
        <div className="bg-foreground/5 flex flex-row items-start gap-4 rounded-xl border p-4">
          <div className="border-border-strong text-accent-foreground flex size-12 shrink-0 items-center justify-center rounded-lg border">
            <Music2Icon size={20} />
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <p className="text-popover-foreground text-[11.5px] tracking-wider uppercase">
              {t("card.package")}
            </p>
            {/* no package yet on an event created from an inquiry */}
            {packageTexts ? (
              <>
                <p className="font-serif text-2xl leading-none">{packageTexts.name}</p>
                {packageTexts.description && (
                  <p className="text-muted-foreground mt-1 text-[13.5px]">
                    {packageTexts.description}
                  </p>
                )}
              </>
            ) : (
              <p className="text-muted-foreground font-serif text-2xl leading-none">
                {t("card.notSet")}
              </p>
            )}
          </div>
        </div>
        <div>
          <h3 className={headingStyles}>{t("card.addons")}</h3>
          {eventAddons.length === 0 ? (
            <p className="text-muted-foreground">{t("card.noAddons")}</p>
          ) : (
            <ul className="flex flex-row flex-wrap gap-2">
              {eventAddons.map((row) => (
                <li key={row.id}>
                  <Badge variant="outline" className="text-muted-foreground border-border-strong">
                    {getAddonName(row.addon, locale)}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </div>
        {message && (
          <div>
            <h3 className={headingStyles}>{t("Form.package.groups.additional")}</h3>
            <p className="text-foreground/85 wrap-anywhere whitespace-pre-line">{message}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
