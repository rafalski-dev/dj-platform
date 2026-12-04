import { SectionHeader } from "@/components/admin/shared/section/sectionHeader";
import {
  PlaylistAlertSkeleton,
  PlaylistHeaderSkeleton,
  SongsCardsSkeleton,
} from "@/components/admin/skeletons/playlistDetailsSkeleton";
import { getTranslations } from "next-intl/server";

// Same order as the client playlist page: alert first, header without the lock toggle
export default async function Loading() {
  const [t, tSongs] = await Promise.all([
    getTranslations("Dashboard.Pages"),
    getTranslations("Admin.Playlists.Details.songs"),
  ]);

  return (
    <>
      <SectionHeader title={t("playlists")} />
      <PlaylistAlertSkeleton />
      <PlaylistHeaderSkeleton isAdmin={false} />
      <SongsCardsSkeleton mustPlayTitle={tSongs("mustPlay")} doNotPlayTitle={tSongs("doNotPlay")} />
    </>
  );
}
