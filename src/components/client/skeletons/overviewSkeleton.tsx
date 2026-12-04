import { Card } from "@/components/ui/shadcn/card";
import { Skeleton, SubSkeleton } from "@/components/ui/shadcn/skeleton";

const TASK_CARDS = 4;

// Mirrors the overview with an event picked: welcome, event card and the step cards.
// The skeleton can't know the state (no event / inquiry / event), so it shows the most common one.
export function OverviewSkeleton() {
  return (
    <>
      {/* welcome + client's name */}
      <header className="flex flex-col gap-1">
        <SubSkeleton className="h-5 w-24" />
        <Skeleton className="h-11.5 w-56 md:h-13" />
      </header>

      {/* event card: badge, name, date, place + days left tile */}
      <Card size="md" className="ring-border-strong md:[--card-spacing:--spacing(8)]">
        <div className="flex flex-col gap-6 px-(--card-spacing) sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col items-start gap-4">
            <Skeleton className="h-6 w-28 rounded-full" />
            <div className="flex flex-col gap-2">
              <SubSkeleton className="h-4 w-40" />
              <Skeleton className="h-8 w-64 md:h-10" />
            </div>
            <SubSkeleton className="-mt-2 h-5 w-48" />
          </div>
          <Skeleton className="h-27 w-32 shrink-0 rounded-xl" />
        </div>
      </Card>

      {/* step cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {Array.from({ length: TASK_CARDS }).map((_, index) => (
          <Card key={index} size="md">
            <div className="flex h-full flex-col items-start gap-4 px-(--card-spacing) sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-3">
                <SubSkeleton className="h-4 w-24" />
                <Skeleton className="h-6.5 w-40" />
                <SubSkeleton className="h-5 w-52" />
              </div>
              <Skeleton className="h-11 w-28 shrink-0 md:h-12" />
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
