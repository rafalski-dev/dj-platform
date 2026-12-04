import { SectionHeader } from "@/components/admin/shared/section/sectionHeader";
import { ContractCardSkeleton } from "@/components/client/skeletons/contractCardSkeleton";
import { getTranslations } from "next-intl/server";

export default async function Loading() {
  const [t, tCard] = await Promise.all([
    getTranslations("Dashboard.Pages"),
    getTranslations("Dashboard.Contract.card"),
  ]);

  return (
    <>
      <SectionHeader title={t("contracts")} />
      <ContractCardSkeleton title={tCard("title")} />
    </>
  );
}
