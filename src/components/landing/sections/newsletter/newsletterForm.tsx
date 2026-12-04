"use client";

import { subscribeNewsletterAction } from "@/actions/landing";
import { FormError } from "@/components/shared/form/formError";
import { Button } from "@/components/ui/shadcn/button";
import { Field, FieldError, FieldGroup } from "@/components/ui/shadcn/field";
import { Input } from "@/components/ui/shadcn/input";
import { Spinner } from "@/components/ui/shadcn/spinner";
import { createNewsletterSchema, NewsletterSchema } from "@/validation/landing";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { NewsletterSuccess } from "./newsletterSuccess";

// Same pattern as the hero date check: React Hook Form + Zod + the action called as a function
export function NewsletterForm() {
  const t = useTranslations("LandingPage.Newsletter");
  const schema = useMemo(() => createNewsletterSchema(t), [t]);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { isSubmitting, errors },
  } = useForm<NewsletterSchema>({ resolver: zodResolver(schema), defaultValues: { email: "" } });

  async function onSubmit({ email }: NewsletterSchema) {
    clearErrors("root.serverError");
    const res = await subscribeNewsletterAction(email);

    if (res.success) return setIsSubscribed(true);

    setError("root.serverError", { message: res.message });
  }

  if (isSubscribed) return <NewsletterSuccess message={t("successMessage")} />;

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="flex w-full flex-col items-center justify-center"
    >
      <FieldGroup className="max-w-130 gap-4">
        <div className="flex flex-col gap-4 md:flex-row md:gap-3">
          <Field data-invalid={!!errors.email}>
            <Input
              {...register("email")}
              className="h-12 rounded-lg px-5"
              type="email"
              autoComplete="email"
              placeholder={t("placeholder")}
              aria-label={t("placeholder")}
              aria-invalid={!!errors.email}
            />
            {errors.email && <FieldError className="px-6">{errors.email.message}</FieldError>}
          </Field>
          <Button disabled={isSubmitting} className="w-full md:w-32" type="submit">
            {isSubmitting ? (
              <>
                <Spinner data-icon="inline-start" />
                {t("btnProcessing")}
              </>
            ) : (
              t("btnSignUp")
            )}
          </Button>
        </div>
        {errors.root?.serverError && <FormError error={errors.root.serverError.message} />}
      </FieldGroup>
    </form>
  );
}
