import { SectionHeader } from "@/components/admin/shared/section/sectionHeader";
import { BreadcrumbsSkeleton } from "@/components/admin/skeletons/breadcrumbsSkeleton";
import { ContractCreateFormSkeleton } from "@/components/admin/skeletons/contractCreateFormSkeleton";
import { getTranslations } from "next-intl/server";

export default async function Loading() {
  const t = await getTranslations("Admin.Contracts.Create");

  return (
    <>
      <BreadcrumbsSkeleton />
      <SectionHeader title={t("title")} />
      <ContractCreateFormSkeleton cardTitle={t("cardTitle")} />
    </>
  );
}
