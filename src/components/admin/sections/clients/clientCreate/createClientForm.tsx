"use client";

import { FieldPath, FormProvider, useForm, useWatch } from "react-hook-form";
import { ClientType } from "./clientType";
import { PersonalDetails } from "./personalDetails";
import { Contact } from "./contact";
import { BusinessDetails } from "./businessDetails";
import { Address } from "./address";
import { IndividualSummary } from "./individualSummary";
import { Button, buttonVariants } from "@/components/ui/shadcn/button";
import { BusinessSummary } from "./businessSummary";
import { Link, useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { zodResolver } from "@hookform/resolvers/zod";
import { createClientSchema, CreateClientType } from "@/validation/clients";
import { useMemo } from "react";
import { createClientAction } from "@/actions/clients";
import { toast } from "@/components/ui/shadcn/toast";
import { Spinner } from "@/components/ui/shadcn/spinner";
import { FormError } from "@/components/shared/form/formError";

const defaultValues = {
  personalDetails: { firstName: "", lastName: "" },
  businessDetails: { businessName: "", taxId: "" },
  contactDetails: { email: "", phone: "" },
  addressDetails: { streetAndNumber: "", postcode: "", city: "", region: "", country: "" },
};

export function CreateClientForm() {
  const t = useTranslations("Admin.Clients.Form");
  const tCreate = useTranslations("Admin.Clients.Create");
  const schema = useMemo(() => createClientSchema(t), [t]);
  const formMethods = useForm<CreateClientType>({ defaultValues, resolver: zodResolver(schema) });
  const {
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
    setError,
  } = formMethods;
  const clientType = useWatch({ control, name: "clientType" });

  const { push } = useRouter();

  async function onSubmit(formData: CreateClientType) {
    const response = await createClientAction(formData);

    if (response.success && response.clientId) {
      toast.add({
        type: "success",
        title: tCreate("toast.successTitle"),
        description: response.message,
      });
      push({ pathname: "/admin/clients/[clientId]", params: { clientId: response.clientId } });
      return;
    }

    setError("root.serverError", { message: response.message });

    if (response.errors) {
      Object.entries(response.errors).forEach(([field, message], index) => {
        setError(field as FieldPath<CreateClientType>, { message }, { shouldFocus: index === 0 });
      });
    }
  }

  return (
    <FormProvider {...formMethods}>
      <form noValidate onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col gap-5">
          <ClientType />
          {clientType && (
            <div className="flex flex-col gap-5 lg:flex-row">
              <div className="flex flex-col gap-5 lg:w-3/5">
                {clientType === "Individual" ? <PersonalDetails /> : <BusinessDetails />}
                <Contact />
                <Address />
              </div>
              <div className="flex flex-col gap-5 lg:sticky lg:top-[calc(5.75rem+var(--demo-bar))] lg:w-2/5 lg:self-start">
                {clientType === "Individual" ? <IndividualSummary /> : <BusinessSummary />}
                {errors.root?.serverError && (
                  <FormError error={errors.root.serverError.message} className="mt-0" />
                )}
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Spinner />
                      <>{t("actions.submitting")}</>
                    </>
                  ) : (
                    <>{tCreate("submit")}</>
                  )}
                </Button>
                <Link href="/admin/clients" className={buttonVariants({ variant: "outline" })}>
                  {t("actions.cancel")}
                </Link>
              </div>
            </div>
          )}
        </div>
      </form>
    </FormProvider>
  );
}
