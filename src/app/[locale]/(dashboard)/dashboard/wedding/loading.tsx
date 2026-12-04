import { SectionHeader } from "@/components/admin/shared/section/sectionHeader";
import { FormCardsSkeleton } from "@/components/client/skeletons/formCardsSkeleton";
import { HeartIcon, UserIcon, UsersIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

export default async function Loading() {
  const t = await getTranslations("Dashboard.WeddingEdit");

  return (
    <>
      <SectionHeader title={t("title")} />
      <FormCardsSkeleton
        cards={[
          { title: t("coupleTitle"), icon: <HeartIcon />, rows: [2] },
          { title: t("witnessesTitle"), icon: <UsersIcon />, rows: [2] },
          { title: t("parentsTitle"), icon: <UserIcon />, rows: [2, 2] },
        ]}
      />
    </>
  );
}
