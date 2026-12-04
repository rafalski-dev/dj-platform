import { SectionHeader } from "@/components/admin/shared/section/sectionHeader";
import { getTranslations } from "next-intl/server";

// The page has no data yet – without this it would get the overview skeleton from the parent folder
export default async function Loading() {
  const t = await getTranslations("Dashboard.Pages");

  return <SectionHeader title={t("events")} />;
}
