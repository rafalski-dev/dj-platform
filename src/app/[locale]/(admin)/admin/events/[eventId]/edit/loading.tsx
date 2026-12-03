import { SectionHeader } from "@/components/admin/shared/section/sectionHeader";
import { BreadcrumbsSkeleton } from "@/components/admin/skeletons/breadcrumbsSkeleton";
import { CreateEventFormSkeleton } from "@/components/admin/skeletons/createEventFormSkeleton";
import { getTranslations } from "next-intl/server";

// the edit form is the create form with data, so it uses the same skeleton
export default async function Loading() {
  const t = await getTranslations("Admin.Events.Edit.page");

  return (
    <>
      <BreadcrumbsSkeleton />
      <SectionHeader title={t("title")} description={t("description")} />
      <CreateEventFormSkeleton />
    </>
  );
}
