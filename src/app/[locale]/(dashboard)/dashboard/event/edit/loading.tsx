import { SectionHeader } from "@/components/admin/shared/section/sectionHeader";
import { FormCardsSkeleton } from "@/components/client/skeletons/formCardsSkeleton";
import { CalendarIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

// The ceremony card is left out – it shows only for weddings, which the skeleton can't know
export default async function Loading() {
  const t = await getTranslations("Dashboard.EventEdit");

  return (
    <>
      <SectionHeader title={t("title")} />
      <FormCardsSkeleton
        cards={[{ title: t("eventTitle"), icon: <CalendarIcon />, rows: [3, 1, 1, 1] }]}
      />
    </>
  );
}
