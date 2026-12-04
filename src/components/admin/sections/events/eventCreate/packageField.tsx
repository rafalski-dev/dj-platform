"use client";

import { RadioGroup, RadioGroupItem } from "@/components/ui/shadcn/radio-group";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/shadcn/field";
import { useController, useFormContext } from "react-hook-form";
import { CrownIcon, PackageIcon } from "lucide-react";
import { FormError } from "@/components/shared/form/formError";
import { useLocale } from "next-intl";
import { CreateEventSchema } from "@/validation/events";
import type { PackageItem } from "@/data/packages";
import { getPackageTexts } from "@/lib/packages";

type PackageFieldProps = {
  packagesList: PackageItem[];
};

export function PackageField({ packagesList }: PackageFieldProps) {
  const locale = useLocale();

  const { control } = useFormContext<CreateEventSchema>();
  const {
    field,
    fieldState: { invalid, error },
  } = useController({ control, name: "package.packageId" });

  return (
    <RadioGroup {...field} onValueChange={field.onChange} value={field.value ?? null}>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {packagesList.map((item) => {
          const { name, description } = getPackageTexts(item, locale);

          return (
            <FieldLabel
              key={item.id}
              className="not-has-data-checked:hover:border-primary/30 has-data-checked:bg-primary/8 has-data-checked:border-gold-light/50 has-data-checked:ring-primary/8 dark:has-data-checked:bg-primary/8 dark:has-data-checked:border-gold-light/50 dark:has-data-checked:ring-primary/8 bg-background/60 rounded-2xl! p-2 transition-[background-color,border-color,box-shadow] duration-200 ease-out has-data-checked:ring-3 dark:has-data-checked:ring-3"
            >
              <Field className="gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="text-muted-foreground group-has-data-checked/field-label:from-gold-light group-has-data-checked/field-label:to-gold-dark group-has-data-checked/field-label:text-primary-foreground bg-gold-light/6 flex size-11 items-center justify-center rounded-lg transition-colors duration-200 ease-out group-has-data-checked/field-label:bg-linear-120">
                    {item.isFeatured ? (
                      <CrownIcon strokeWidth={1.8} size={20} />
                    ) : (
                      <PackageIcon strokeWidth={1.8} size={20} />
                    )}
                  </div>
                  <RadioGroupItem value={item.id} />
                </div>
                <FieldContent className="gap-1">
                  <FieldTitle className="text-foreground text-base font-bold">{name}</FieldTitle>
                  {description && (
                    <FieldDescription className="text-subtle-foreground text-[13px]">
                      {description}
                    </FieldDescription>
                  )}
                </FieldContent>
              </Field>
            </FieldLabel>
          );
        })}
      </div>
      {invalid && <FormError error={error?.message} />}
    </RadioGroup>
  );
}
