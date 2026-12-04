import { SectionHeader } from "@/components/admin/shared/section/sectionHeader";
import { FormCardsSkeleton } from "@/components/client/skeletons/formCardsSkeleton";
import { SparklesIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

export default async function Loading() {
  const t = await getTranslations("Dashboard.AddonsEdit");

  return (
    <>
      <SectionHeader title={t("title")} />
      <FormCardsSkeleton
        cards={[{ title: t("cardTitle"), icon: <SparklesIcon />, rows: [1, 1, 1] }]}
      />
    </>
  );
}
