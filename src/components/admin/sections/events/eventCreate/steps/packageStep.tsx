"use client";

import { GeneralCardHeader } from "@/components/admin/shared/generalCardHeader";
import { Button } from "@/components/ui/shadcn/button";
import { Card, CardContent } from "@/components/ui/shadcn/card";
import { useCreateEventContext } from "@/hooks/useCreateEventContext";
import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";

import { ControlledTextarea } from "@/components/shared/form/textareaField";
import { PackageField } from "../packageField";
import { FormFieldset } from "../formFieldset";
import { AddonsField } from "../addonsField";
import { CreateEventSchema } from "@/validation/events";
import type { AddonItem } from "@/data/addons";
import type { PackageItem } from "@/data/packages";

type PackageStepProps = {
  addonsList: AddonItem[];
  packagesList: PackageItem[];
};

export function PackageStep({ addonsList, packagesList }: PackageStepProps) {
  const t = useTranslations("Admin.Events.Form");
  const { setCurrentStep } = useCreateEventContext();
  const { control, trigger } = useFormContext<CreateEventSchema>();

  return (
    <div className="flex flex-col gap-5">
      <Card>
        <GeneralCardHeader title={t("steps.package")} />
        <CardContent className="flex flex-col gap-6">
          {/* no packages in Settings – nothing to pick */}
          {packagesList.length > 0 && (
            <FormFieldset title={t("package.groups.package")} className="md:grid-cols-1">
              <PackageField packagesList={packagesList} />
            </FormFieldset>
          )}
          <div className={packagesList.length > 0 ? "border-t pt-6" : undefined}>
            <FormFieldset title={t("package.groups.addons")} className="md:grid-cols-1">
              <AddonsField addonsList={addonsList} />
            </FormFieldset>
          </div>
          <div className="border-t pt-6">
            <FormFieldset title={t("package.groups.additional")} className="md:grid-cols-1">
              <ControlledTextarea
                name="package.message"
                control={control}
                label={t("package.message.label")}
                placeholder={t("package.message.placeholder")}
                counter={2000}
                className="min-h-30"
              />
            </FormFieldset>
          </div>
        </CardContent>
      </Card>
      <div className="flex justify-between">
        <Button variant="outline" size="sm" onClick={() => setCurrentStep((prev) => prev - 1)}>
          {t("navigation.prev")}
        </Button>
        <Button
          size="sm"
          onClick={async () => {
            const isCorrect = await trigger("package");
            if (isCorrect) setCurrentStep((prev) => prev + 1);
          }}
        >
          {t("navigation.next")}
        </Button>
      </div>
    </div>
  );
}
