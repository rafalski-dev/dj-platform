"use client";

import { FieldPath, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useMemo } from "react";
import { toast } from "@/components/ui/shadcn/toast";
import { Button } from "@/components/ui/shadcn/button";
import { Spinner } from "@/components/ui/shadcn/spinner";
import { ControlledInput } from "@/components/shared/form/inputFields";
import { ControlledCheckbox } from "@/components/shared/form/checkboxField";
import { ControlledTextarea } from "@/components/shared/form/textareaField";
import { packageSchema, PackageDetailsType } from "@/validation/settings";

type ActionResult = {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
};

type PackageFormProps = {
  defaultValues: PackageDetailsType;
  submitLabel: string;
  onSubmit: (data: PackageDetailsType) => Promise<ActionResult>;
  onDone: () => void;
};

// One package's name, description and what's included – opened inside the Packages card
export function PackageForm({ defaultValues, submitLabel, onSubmit, onDone }: PackageFormProps) {
  const t = useTranslations("Admin.Settings");
  const schema = useMemo(() => packageSchema(t), [t]);
  const {
    control,
    handleSubmit,
    setError,
    formState: { isSubmitting, isDirty },
  } = useForm<PackageDetailsType>({ defaultValues, resolver: zodResolver(schema) });

  async function submit(formData: PackageDetailsType) {
    const response = await onSubmit(formData);

    if (!response.success) {
      toast.add({ type: "error", title: "Package wasn't saved", description: response.message });

      if (response.errors) {
        Object.entries(response.errors).forEach(([field, message]) => {
          setError(field as FieldPath<PackageDetailsType>, { message });
        });
      }
      return;
    }

    toast.add({ type: "success", title: response.message });
    onDone();
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(submit)}
      className="border-border-strong flex flex-col gap-3 rounded-xl border p-4"
    >
      <div className="flex flex-col gap-3 md:flex-row">
        <ControlledInput
          control={control}
          name="namePl"
          label="Name (PL)"
          placeholder="e.g. Premium"
          required
        />
        <ControlledInput
          control={control}
          name="nameEn"
          label="Name (EN)"
          placeholder="e.g. Premium"
        />
      </div>
      <ControlledTextarea
        control={control}
        name="descriptionPl"
        label="Description (PL)"
        placeholder="Dla kogo jest ten pakiet"
        counter={300}
      />
      <ControlledTextarea
        control={control}
        name="descriptionEn"
        label="Description (EN)"
        placeholder="Who this package is for"
        counter={300}
      />
      <ControlledTextarea
        control={control}
        name="featuresPl"
        label="What's included (PL) – one per line"
        placeholder={"Nagłośnienie sali\nOświetlenie parkietu"}
        className="min-h-30"
      />
      <ControlledTextarea
        control={control}
        name="featuresEn"
        label="What's included (EN) – one per line"
        placeholder={"Venue sound\nDancefloor lighting"}
        className="min-h-30"
      />
      <ControlledCheckbox
        control={control}
        name="isFeatured"
        label="Most popular – highlighted on the landing page"
      />
      <div className="flex flex-row justify-end gap-2">
        <Button type="button" variant="outline" size="sm" onClick={onDone} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button type="submit" size="sm" disabled={isSubmitting || !isDirty}>
          {isSubmitting ? (
            <>
              <Spinner />
              Saving
            </>
          ) : (
            submitLabel
          )}
        </Button>
      </div>
    </form>
  );
}
