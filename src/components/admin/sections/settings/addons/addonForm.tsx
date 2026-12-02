"use client";

import { FieldPath, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useMemo } from "react";
import { toast } from "@/components/ui/shadcn/toast";
import { Button } from "@/components/ui/shadcn/button";
import { Spinner } from "@/components/ui/shadcn/spinner";
import { ControlledInput } from "@/components/shared/form/inputFields";
import { ControlledCheckbox } from "@/components/shared/form/checkboxField";
import { ControlledTextarea } from "@/components/shared/form/textareaField";
import { addonSchema, AddonDetailsType } from "@/validation/settings";

type ActionResult = {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
};

type AddonFormProps = {
  defaultValues: AddonDetailsType;
  submitLabel: string;
  onSubmit: (data: AddonDetailsType) => Promise<ActionResult>;
  onDone: () => void;
};

// One add-on's name, price and description – opened inside the Add-ons card
export function AddonForm({ defaultValues, submitLabel, onSubmit, onDone }: AddonFormProps) {
  const t = useTranslations("Admin.Settings");
  const schema = useMemo(() => addonSchema(t), [t]);
  const {
    control,
    handleSubmit,
    setError,
    formState: { isSubmitting, isDirty },
  } = useForm<AddonDetailsType>({ defaultValues, resolver: zodResolver(schema) });
  // a free add-on has no price to type in
  const isFree = useWatch({ control, name: "isFree" });

  async function submit(formData: AddonDetailsType) {
    const response = await onSubmit(formData);

    if (!response.success) {
      toast.add({ type: "error", title: "Add-on wasn't saved", description: response.message });

      if (response.errors) {
        Object.entries(response.errors).forEach(([field, message]) => {
          setError(field as FieldPath<AddonDetailsType>, { message });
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
          placeholder="e.g. Fotobudka"
          required
        />
        <ControlledInput
          control={control}
          name="nameEn"
          label="Name (EN)"
          placeholder="e.g. Photo booth"
        />
      </div>
      {!isFree && (
        <ControlledInput
          control={control}
          name="price"
          label="Price"
          type="number"
          placeholder="e.g. 800"
          icon="zł"
          align="inline-end"
          required
        />
      )}
      <ControlledCheckbox
        control={control}
        name="isFree"
        label="Free – included at no extra cost"
      />
      <ControlledTextarea
        control={control}
        name="descriptionPl"
        label="Description (PL)"
        placeholder="Co para dostaje w tym dodatku"
        counter={300}
      />
      <ControlledTextarea
        control={control}
        name="descriptionEn"
        label="Description (EN)"
        placeholder="What the couple gets with this add-on"
        counter={300}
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
