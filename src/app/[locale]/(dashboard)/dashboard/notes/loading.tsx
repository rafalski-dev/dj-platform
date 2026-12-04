import { SectionHeader } from "@/components/admin/shared/section/sectionHeader";
import { NotesBoardSkeleton } from "@/components/client/skeletons/notesBoardSkeleton";
import { getTranslations } from "next-intl/server";

export default async function Loading() {
  const [t, tNotes] = await Promise.all([
    getTranslations("Dashboard.Pages"),
    getTranslations("Notes"),
  ]);

  return (
    <>
      <SectionHeader title={t("notes")} />
      <NotesBoardSkeleton title={tNotes("title")} />
    </>
  );
}
