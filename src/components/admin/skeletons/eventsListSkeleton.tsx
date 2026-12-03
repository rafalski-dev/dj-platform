import { Skeleton, SubSkeleton } from "@/components/ui/shadcn/skeleton";

// Same grid and card shape as EventsList (Card size="md": rounded-xl, 20px padding)
export function EventsListSkeleton({ count }: { count: number }) {
  return (
    <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {Array.from({ length: count }).map((_, index) => (
        <li key={index} className="bg-card border-border flex flex-col gap-5 rounded-xl border p-5">
          {/* header: type, name, status badge + date tile */}
          <div className="flex items-start gap-4 border-b pb-5">
            {/* heights follow the real text: type 16px, name 33px + mb-2, badge 28px */}
            <div className="flex flex-1 flex-col gap-2">
              <SubSkeleton className="h-4 w-24" />
              <Skeleton className="mb-2 h-8 w-48" />
              <Skeleton className="h-7 w-20 rounded-full" />
            </div>
            <Skeleton className="h-24 w-20 shrink-0 rounded-xl" />
          </div>

          {/* hours / package / guests, then place – label 16px + value 22px, like the real dt/dd */}
          <div className="grid grid-cols-3 gap-4">
            <div className="flex flex-col gap-1">
              <SubSkeleton className="h-4 w-14" />
              <Skeleton className="h-5.5 w-24" />
            </div>
            <div className="flex flex-col items-center gap-1">
              <SubSkeleton className="h-4 w-14" />
              <Skeleton className="h-5.5 w-16" />
            </div>
            <div className="flex flex-col items-end gap-1">
              <SubSkeleton className="h-4 w-14" />
              <Skeleton className="h-5.5 w-10" />
            </div>
            <div className="col-span-3 flex flex-col gap-1">
              <SubSkeleton className="h-4 w-14" />
              <Skeleton className="h-5.5 w-56" />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
