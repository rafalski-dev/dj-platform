import { BreadcrumbsSkeleton } from "@/components/admin/skeletons/breadcrumbsSkeleton";
import { PlaylistDetailsSkeleton } from "@/components/admin/skeletons/playlistDetailsSkeleton";
import { getTranslations } from "next-intl/server";

export default async function Loading() {
  const t = await getTranslations("Admin.Playlists.Details.songs");

  return (
    <>
      <BreadcrumbsSkeleton />
      <PlaylistDetailsSkeleton mustPlayTitle={t("mustPlay")} doNotPlayTitle={t("doNotPlay")} />
    </>
  );
}
