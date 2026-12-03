import { SearchBar } from "@/components/admin/shared/searchBar";
import { PaginationSkeleton } from "@/components/admin/skeletons/paginationSkeleton";
import { PlaylistsListSkeleton } from "@/components/admin/skeletons/playlistsListSkeleton";
import { RowsPerPageSkeleton } from "@/components/admin/skeletons/rowsPerPageSkeleton";
import { SectionHeaderSkeleton } from "@/components/admin/skeletons/sectionHeaderSkeleton";
import { ROWS_PER_PAGE } from "@/lib/searchParams";
import { getTranslations } from "next-intl/server";

// the contracts list has the same table/cards shape as playlists (the page uses the same fallback)
export default async function Loading() {
  const t = await getTranslations("Admin.Contracts");

  return (
    <>
      <SectionHeaderSkeleton
        title={t("title")}
        action={{ btnLabel: t("addingBtn"), pathname: "/admin/contracts/create" }}
      />
      <SearchBar placeholder={t("searchBar.placeholder")} />
      <div className="flex flex-col gap-4">
        <PlaylistsListSkeleton count={ROWS_PER_PAGE[0]} />
        <div className="flex flex-row justify-between px-4 md:px-0">
          <RowsPerPageSkeleton />
          <PaginationSkeleton />
        </div>
      </div>
    </>
  );
}
