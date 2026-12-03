import { SearchBar } from "@/components/admin/shared/searchBar";
import { EventsListSkeleton } from "@/components/admin/skeletons/eventsListSkeleton";
import { PaginationSkeleton } from "@/components/admin/skeletons/paginationSkeleton";
import { RowsPerPageSkeleton } from "@/components/admin/skeletons/rowsPerPageSkeleton";
import { SectionHeaderSkeleton } from "@/components/admin/skeletons/sectionHeaderSkeleton";
import { ROWS_PER_PAGE_EVENTS } from "@/lib/searchParams";
import { getTranslations } from "next-intl/server";

export default async function Loading() {
  const t = await getTranslations("Admin.Events");

  return (
    <>
      <SectionHeaderSkeleton
        title={t("title")}
        action={{ btnLabel: t("addingBtn"), pathname: "/admin/events/create" }}
      />
      <div className="flex items-center gap-4">
        <SearchBar placeholder={"Search by title, date, client..."} />
      </div>
      <div className="flex flex-col gap-4">
        <EventsListSkeleton count={ROWS_PER_PAGE_EVENTS[0]} />
        <div className="flex flex-row justify-between px-4 md:px-0">
          <RowsPerPageSkeleton />
          <PaginationSkeleton />
        </div>
      </div>
    </>
  );
}
