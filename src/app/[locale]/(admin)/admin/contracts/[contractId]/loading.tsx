import { BreadcrumbsSkeleton } from "@/components/admin/skeletons/breadcrumbsSkeleton";
import { ContractDetailsSkeleton } from "@/components/admin/skeletons/contractDetailsSkeleton";
import { getTranslations } from "next-intl/server";

export default async function Loading() {
  const t = await getTranslations("Admin.Contracts.Details.stepper");

  return (
    <>
      <BreadcrumbsSkeleton />
      <ContractDetailsSkeleton stepperTitle={t("title")} />
    </>
  );
}
