"use client";

import { eventAddonsAction } from "@/actions/dashboard";
import { GeneralCardHeader } from "@/components/admin/shared/generalCardHeader";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/shadcn/alert";
import { Button } from "@/components/ui/shadcn/button";
import { Card, CardContent } from "@/components/ui/shadcn/card";
import { Checkbox } from "@/components/ui/shadcn/checkbox";
import { Field, FieldLabel } from "@/components/ui/shadcn/field";
import { Spinner } from "@/components/ui/shadcn/spinner";
import { toast } from "@/components/ui/shadcn/toast";
import type { AddonItem } from "@/data/addons";
import { useRouter } from "@/i18n/navigation";
import { getAddonName } from "@/lib/addons";
import { EventAddonsType } from "@/validation/dashboard";
import { LockIcon, SparklesIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useController, useForm, useWatch } from "react-hook-form";

type AddonsFormProps = {
  eventId: string;
  // price – the booked one for a booked add-on, today's for the rest
  addonsList: AddonItem[];
  // the contract is sent – the add-ons are only shown
  isLocked: boolean;
  defaultValues: EventAddonsType;
};

// The client checks the add-ons they want – after saving, back to the overview
export function AddonsForm({ eventId, addonsList, isLocked, defaultValues }: AddonsFormProps) {
  const t = useTranslations("Dashboard.AddonsEdit");
  const locale = useLocale();
  const { push } = useRouter();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, isDirty },
  } = useForm<EventAddonsType>({ defaultValues });
  const { field } = useController({ name: "addons", control });
  const selected = useWatch({ control, name: "addons" });

  const total = addonsList
    .filter((addon) => selected.includes(addon.id))
    .reduce((sum, addon) => sum + addon.price, 0);

  async function onSubmit(formData: EventAddonsType) {
    const response = await eventAddonsAction(eventId, formData);

    if (!response.success) {
      toast.add({ type: "error", title: t("notSaved"), description: response.message });
      return;
    }

    toast.add({ type: "success", title: response.message });
    push("/dashboard");
  }

  function onCheckedChange(addonId: string, checked: boolean) {
    if (checked) return field.onChange([...field.value, addonId]);
    field.onChange(field.value.filter((value) => value !== addonId));
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex w-full flex-col gap-5">
      {isLocked && (
        // same look as the overview alert
        <Alert className="border-accent/30 bg-accent/5 text-accent-foreground rounded-xl px-4 py-3">
          <LockIcon />
          <AlertTitle>{t("locked.title")}</AlertTitle>
          <AlertDescription>{t("locked.description")}</AlertDescription>
        </Alert>
      )}

      <Card size="sm">
        <GeneralCardHeader title={t("cardTitle")} icon={<SparklesIcon />} />
        <CardContent className="flex flex-col gap-3">
          {addonsList.length === 0 && <p className="text-muted-foreground">{t("empty")}</p>}

          {addonsList.map((addon) => {
            const description = (locale === "en" && addon.descriptionEn) || addon.descriptionPl;

            return (
              <FieldLabel
                key={addon.id}
                htmlFor={addon.id}
                className="not-has-data-checked:hover:border-primary/30 has-data-checked:bg-primary/8 has-data-checked:border-gold-light/50 has-data-checked:ring-primary/8 dark:has-data-checked:bg-primary/8 dark:has-data-checked:border-gold-light/50 dark:has-data-checked:ring-primary/8 bg-background/60 transition-[background-color,border-color,box-shadow] duration-200 ease-out has-data-checked:ring-3 dark:has-data-checked:ring-3"
              >
                <Field orientation="horizontal" className="items-start justify-between gap-4">
                  <div className="flex flex-col gap-0.5">
                    <p className="text-foreground">{getAddonName(addon, locale)}</p>
                    {description && (
                      <p className="text-muted-foreground text-sm font-light">{description}</p>
                    )}
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <p className="text-gold-light">
                      {addon.price === 0 ? t("free") : t("price", { price: addon.price })}
                    </p>
                    <Checkbox
                      id={addon.id}
                      name={field.name}
                      disabled={isLocked}
                      checked={field.value.includes(addon.id)}
                      onCheckedChange={(checked) => onCheckedChange(addon.id, checked)}
                    />
                  </div>
                </Field>
              </FieldLabel>
            );
          })}

          {addonsList.length > 0 && (
            <div className="border-border flex justify-between border-t pt-3">
              <p className="text-muted-foreground">{t("total")}</p>
              <p className="text-foreground">{t("price", { price: total })}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {!isLocked && (
        <Button type="submit" className="self-end" disabled={isSubmitting || !isDirty}>
          {isSubmitting ? (
            <>
              <Spinner />
              {t("saving")}
            </>
          ) : (
            t("save")
          )}
        </Button>
      )}
    </form>
  );
}
