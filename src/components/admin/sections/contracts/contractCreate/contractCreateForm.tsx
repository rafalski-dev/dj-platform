"use client";

import { useMemo } from "react";
import { FieldPath, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/shadcn/button";
import { CardContent, CardFooter } from "@/components/ui/shadcn/card";
import { Spinner } from "@/components/ui/shadcn/spinner";
import { toast } from "@/components/ui/shadcn/toast";
import { ControlledSearchSelect } from "@/components/shared/form/comboxField";
import { ControlledInput } from "@/components/shared/form/inputFields";
import { FormError } from "@/components/shared/form/formError";
import { useRouter } from "@/i18n/navigation";
import { createContractAction } from "@/actions/contracts";
import { createContractSchema, CreateContractSchema } from "@/validation/contracts";
import type { ClientWithEvents } from "@/data/contracts";
import { EventRadioField } from "./eventRadioField";

export function ContractCreateForm({ clients }: { clients: ClientWithEvents[] }) {
  const t = useTranslations("Admin.Contracts.Form");
  const { push } = useRouter();
  const schema = useMemo(() => createContractSchema(t), [t]);

  const {
    control,
    handleSubmit,
    resetField,
    setValue,
    setError,
    formState: { isSubmitting, errors },
  } = useForm<CreateContractSchema>({
    resolver: zodResolver(schema),
    // an empty string keeps the price input controlled from the first render
    defaultValues: { price: "" },
  });

  const selectedClient = useWatch({ control, name: "client" });

  const mappedClients = clients.map(({ id, name }) => ({ label: name, value: id }));

  const clientEvents = clients.find((client) => client.id === selectedClient?.value)?.events;

  function handleClientSelect(client: { label: string; value: string }) {
    const events = clients.find(({ id }) => id === client.value)?.events;

    if (events?.length === 1) {
      setValue("event", events[0].id, { shouldValidate: true });
      return;
    }

    resetField("event");
  }

  async function onSubmit(formData: CreateContractSchema) {
    const response = await createContractAction(formData);

    if (response.success && response.contractId) {
      toast.add({ type: "success", title: t("toast.successTitle"), description: response.message });
      // straight to the new contract – the admin sends it from there
      push({
        pathname: "/admin/contracts/[contractId]",
        params: { contractId: response.contractId },
      });
      return;
    }

    setError("root.serverError", { message: response.message });

    if (response.errors) {
      Object.entries(response.errors).forEach(([key, message], index) =>
        setError(key as FieldPath<CreateContractSchema>, { message }, { shouldFocus: index === 0 }),
      );
    }
  }

  return (
    <>
      <CardContent>
        <form id="createContract" noValidate onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-5">
            <ControlledSearchSelect
              name="client"
              control={control}
              label={t("client.label")}
              placeholder={t("client.placeholder")}
              items={mappedClients}
              onSelect={handleClientSelect}
              required
            />
            <EventRadioField control={control} events={clientEvents} />
            <ControlledInput
              name="price"
              control={control}
              type="number"
              label={t("price.label")}
              placeholder={t("price.placeholder")}
              icon="zł"
              align="inline-end"
              required
            />
            {errors.root?.serverError && (
              <FormError error={errors.root.serverError.message} className="mt-0" />
            )}
          </div>
        </form>
      </CardContent>
      <CardFooter className="justify-end">
        <Button form="createContract" type="submit" size="sm" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Spinner />
              {t("submitting")}
            </>
          ) : (
            t("submit")
          )}
        </Button>
      </CardFooter>
    </>
  );
}
