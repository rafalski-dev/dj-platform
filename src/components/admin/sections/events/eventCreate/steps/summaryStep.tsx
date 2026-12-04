"use client";

import { GeneralCardHeader } from "@/components/admin/shared/generalCardHeader";
import { Button } from "@/components/ui/shadcn/button";
import { EditIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/shadcn/card";
import { Separator } from "@/components/ui/shadcn/separator";
import { Spinner } from "@/components/ui/shadcn/spinner";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import { useCreateEventContext } from "@/hooks/useCreateEventContext";
import { useFormContext, useFormState } from "react-hook-form";
import { SummaryItem } from "@/components/admin/shared/summaryRow";
import { CreateEventSchema } from "@/validation/events";
import type { AddonItem } from "@/data/addons";
import type { PackageItem } from "@/data/packages";
import { getAddonName } from "@/lib/addons";
import { getPackageTexts } from "@/lib/packages";

type SummaryStepProps = {
  addonsList: AddonItem[];
  packagesList: PackageItem[];
};

export function SummaryStep({ addonsList, packagesList }: SummaryStepProps) {
  const t = useTranslations("Admin.Events.Form");
  const tHeader = useTranslations("Admin.GeneralCardHeader");
  const { setCurrentStep, submitLabel } = useCreateEventContext();
  const { getValues } = useFormContext<CreateEventSchema>();
  const { isSubmitting } = useFormState<CreateEventSchema>();
  const summaryValues = getValues();
  const format = useFormatter();
  const locale = useLocale();
  const selectedPackage = packagesList.find((item) => item.id === summaryValues.package.packageId);

  return (
    <div className="flex flex-col gap-5">
      <Card>
        <GeneralCardHeader
          title={t("steps.eventType")}
          action={{
            onActionBtnClick: () => setCurrentStep(1),
            btnLabel: tHeader("edit"),
            btnIcon: <EditIcon className="size-3.5" />,
          }}
        />
        <CardContent className="flex flex-col gap-3">
          <SummaryItem
            label={t("steps.eventType")}
            value={t(`eventTypes.${summaryValues.eventType.type}.title`)}
          />
          {summaryValues.eventType.type === "Other" && (
            <SummaryItem
              label={t("eventType.custom.label")}
              value={summaryValues.eventType.altType}
            />
          )}
        </CardContent>
      </Card>
      <Card>
        <GeneralCardHeader
          title={t("steps.basics")}
          action={{
            onActionBtnClick: () => setCurrentStep(2),
            btnLabel: tHeader("edit"),
            btnIcon: <EditIcon className="size-3.5" />,
          }}
        />
        <CardContent className="flex flex-col gap-3">
          <SummaryItem label={t("basics.client.label")} value={summaryValues.basics.client.label} />
          <SummaryItem label={t("basics.guests.label")} value={summaryValues.basics.guestCount} />
          <SummaryItem
            label={t("basics.eventTitle.label")}
            value={summaryValues.basics.eventTitle}
          />
          {summaryValues.eventType.type === "Wedding" && (
            <>
              <Separator />
              <SummaryItem
                label={t("basics.wedding.bride")}
                value={summaryValues.basics.wedding.bride}
              />
              <SummaryItem
                label={t("basics.wedding.groom")}
                value={summaryValues.basics.wedding.groom}
              />
              <Separator />
              <SummaryItem
                label={t("basics.wedding.brideWitness")}
                value={summaryValues.basics.wedding.brideWitness}
              />
              <SummaryItem
                label={t("basics.wedding.groomWitness")}
                value={summaryValues.basics.wedding.groomWitness}
              />
              <Separator />
              <SummaryItem
                label={t("summary.brideMother")}
                value={summaryValues.basics.wedding.brideMother}
              />
              <SummaryItem
                label={t("summary.brideFather")}
                value={summaryValues.basics.wedding.brideFather}
              />
              <SummaryItem
                label={t("summary.groomMother")}
                value={summaryValues.basics.wedding.groomMother}
              />
              <SummaryItem
                label={t("summary.groomFather")}
                value={summaryValues.basics.wedding.groomFather}
              />
            </>
          )}
        </CardContent>
      </Card>

      <Card>
        <GeneralCardHeader
          title={t("steps.dateAndPlace")}
          action={{
            onActionBtnClick: () => setCurrentStep(3),
            btnLabel: tHeader("edit"),
            btnIcon: <EditIcon className="size-3.5" />,
          }}
        />
        <CardContent className="flex flex-col gap-3">
          <SummaryItem
            label={t("summary.eventDate")}
            value={format.dateTime(summaryValues.dateAndPlace.eventDate, {
              dateStyle: "full",
            })}
          />
          <SummaryItem
            label={t("dateAndPlace.startsAt.label")}
            value={summaryValues.dateAndPlace.eventStartTime}
          />
          <SummaryItem
            label={t("dateAndPlace.endsAt.label")}
            value={summaryValues.dateAndPlace.eventEndTime}
          />
          <SummaryItem
            label={t("dateAndPlace.eventPlace.label")}
            value={summaryValues.dateAndPlace.eventPlace}
          />
          <SummaryItem
            label={t("dateAndPlace.address.label")}
            value={summaryValues.dateAndPlace.eventAddress}
          />
          {summaryValues.eventType.type === "Wedding" && (
            <>
              <Separator />
              <SummaryItem
                label={t("dateAndPlace.weddingKind.label")}
                value={
                  summaryValues.dateAndPlace.weddingKind &&
                  t(`dateAndPlace.weddingKind.options.${summaryValues.dateAndPlace.weddingKind}`)
                }
              />
              {summaryValues.dateAndPlace.weddingKind !== "None" && (
                <>
                  <SummaryItem
                    label={t("summary.ceremonyDate")}
                    value={
                      summaryValues.dateAndPlace.ceremonyDate &&
                      format.dateTime(summaryValues.dateAndPlace.ceremonyDate, {
                        dateStyle: "full",
                      })
                    }
                  />
                  <SummaryItem
                    label={t("summary.ceremonyStartTime")}
                    value={summaryValues.dateAndPlace.ceremonyStartTime}
                  />
                  {(summaryValues.dateAndPlace.weddingKind !== "Outdoor" ||
                    summaryValues.dateAndPlace.ceremonyAtVenue) && (
                    <>
                      <SummaryItem
                        label={t("dateAndPlace.ceremonyPlace.label")}
                        value={
                          summaryValues.dateAndPlace.ceremonyAtVenue
                            ? summaryValues.dateAndPlace.eventPlace
                            : summaryValues.dateAndPlace.ceremonyPlace
                        }
                      />
                      <SummaryItem
                        label={t("summary.ceremonyAddress")}
                        value={
                          summaryValues.dateAndPlace.ceremonyAtVenue
                            ? summaryValues.dateAndPlace.eventAddress
                            : summaryValues.dateAndPlace.ceremonyAddress
                        }
                      />
                    </>
                  )}
                </>
              )}
            </>
          )}
        </CardContent>
      </Card>

      <Card>
        <GeneralCardHeader
          title={t("steps.package")}
          action={{
            onActionBtnClick: () => setCurrentStep(4),
            btnLabel: tHeader("edit"),
            btnIcon: <EditIcon className="size-3.5" />,
          }}
        />
        <CardContent className="flex flex-col gap-3">
          <SummaryItem
            label={t("package.groups.package")}
            value={selectedPackage && getPackageTexts(selectedPackage, locale).name}
          />
          <SummaryItem
            label={t("package.groups.addons")}
            value={addonsList
              .filter((addon) => summaryValues.package.addons.includes(addon.id))
              .map((addon) => getAddonName(addon, locale))
              .join(", ")}
          />
          <Separator />
          <SummaryItem label={t("package.message.label")} value={summaryValues.package.message} />
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button
          variant="outline"
          size="sm"
          disabled={isSubmitting}
          onClick={() => setCurrentStep((prev) => prev - 1)}
        >
          {t("navigation.prev")}
        </Button>
        <Button size="sm" type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Spinner />
              {t("navigation.submitting")}
            </>
          ) : (
            (submitLabel ?? t("navigation.submit"))
          )}
        </Button>
      </div>
    </div>
  );
}
