"use client";

import { FieldPath, FormProvider, useForm, useWatch } from "react-hook-form";
import { ClientType } from "../clientCreate/clientType";
import { PersonalDetails } from "../clientCreate/personalDetails";
import { BusinessDetails } from "../clientCreate/businessDetails";
import { Contact } from "../clientCreate/contact";
import { Address } from "../clientCreate/address";
import { IndividualSummary } from "../clientCreate/individualSummary";
import { BusinessSummary } from "../clientCreate/businessSummary";
import { Button, buttonVariants } from "@/components/ui/shadcn/button";
import { Link, useRouter } from "@/i18n/navigation";
import { Spinner } from "@/components/ui/shadcn/spinner";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { createClientSchema, CreateClientType } from "@/validation/clients";
import { useTranslations } from "next-intl";
import { editClientAction } from "@/actions/clients";
import { toast } from "@/components/ui/shadcn/toast";
import { getClientToEdit } from "@/data/clients";
import { FormError } from "@/components/shared/form/formError";

type EditClientFormProps = {
  fetchedData: NonNullable<Awaited<ReturnType<typeof getClientToEdit>>>;
  clientId: string;
};

export function EditClientForm({ fetchedData, clientId }: EditClientFormProps) {
  const t = useTranslations("Admin.Clients.Form");
  const tEdit = useTranslations("Admin.Clients.Edit");
  const { push } = useRouter();
  const schema = useMemo(() => createClientSchema(t), [t]);

  const defaultValues = {
    clientType: fetchedData.clientType,
    personalDetails: {
      firstName: fetchedData.firstName,
      lastName: fetchedData.lastName,
      gender: fetchedData.gender ?? undefined,
    },
    businessDetails: {
      businessName: fetchedData.businessName ?? "",
      taxId: fetchedData.taxId ?? "",
    },
    contactDetails: {
      email: fetchedData.email ?? "",
      phone: fetchedData.phone ?? "",
    },
    addressDetails: {
      streetAndNumber: fetchedData.streetAndNumber ?? "",
      postcode: fetchedData.postcode ?? "",
      city: fetchedData.city ?? "",
      region: fetchedData.region ?? "",
      country: fetchedData.country ?? "",
    },
  };

  const methods = useForm<CreateClientType>({
    resolver: zodResolver(schema),
    defaultValues,
  });
  const {
    handleSubmit,
    control,
    formState: { isSubmitting, isDirty, errors },
    setError,
  } = methods;

  const clientType = useWatch({ control, name: "clientType" });

  async function onSubmit(formData: CreateClientType) {
    const response = await editClientAction(formData, clientId);

    if (response.success) {
      toast.add({
        type: "success",
        title: tEdit("toast.successTitle"),
        description: response.message,
      });
      push({ pathname: "/admin/clients/[clientId]", params: { clientId: clientId } });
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
    <FormProvider {...methods}>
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
                <Button disabled={isSubmitting || !isDirty} type="submit">
                  {isSubmitting ? (
                    <>
                      <Spinner /> {t("actions.submitting")}
                    </>
                  ) : (
                    <>{tEdit("submit")}</>
                  )}
                </Button>
                <Link
                  href={{ pathname: "/admin/clients/[clientId]", params: { clientId: clientId } }}
                  className={buttonVariants({ variant: "outline" })}
                >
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
