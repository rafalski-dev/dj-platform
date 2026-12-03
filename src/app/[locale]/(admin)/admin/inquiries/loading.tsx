import { SearchBar } from "@/components/admin/shared/searchBar";
import { FiltersSkeleton } from "@/components/admin/skeletons/filtersSkeleton";
import { InquiriesListSkeleton } from "@/components/admin/skeletons/inquiriesListSkeleton";
import { PaginationSkeleton } from "@/components/admin/skeletons/paginationSkeleton";
import { RowsPerPageSkeleton } from "@/components/admin/skeletons/rowsPerPageSkeleton";
import { SectionHeaderSkeleton } from "@/components/admin/skeletons/sectionHeaderSkeleton";
import { filtersInquiriesData } from "@/constants/admin/filtersOptions";
import { ROWS_PER_PAGE_EVENTS } from "@/lib/searchParams";
import { getTranslations } from "next-intl/server";

export default async function Loading() {
  const t = await getTranslations("Admin.Inquiries");

  return (
    <>
      <SectionHeaderSkeleton title={t("title")} />
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <SearchBar placeholder={t("searchBar.placeholder")} />
        <FiltersSkeleton count={filtersInquiriesData.length} />
      </div>
      <div className="flex flex-col gap-4">
        <InquiriesListSkeleton count={ROWS_PER_PAGE_EVENTS[0]} />
        <div className="flex flex-row justify-between px-4 md:px-0">
          <RowsPerPageSkeleton />
          <PaginationSkeleton />
        </div>
      </div>
    </>
  );
}
