import { GeneralCardHeader } from "@/components/admin/shared/generalCardHeader";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/shadcn/card";
import { Skeleton, SubSkeleton } from "@/components/ui/shadcn/skeleton";
import { BanIcon, Music2Icon } from "lucide-react";

const SONG_ROWS = 3;

// Mirrors the playlist page: PlaylistHeader, the open/locked alert and both SongsCards.
// Highlighted moments are left out – they show only for weddings, which the skeleton can't know.
export function PlaylistDetailsSkeleton({
  mustPlayTitle,
  doNotPlayTitle,
}: {
  mustPlayTitle: string;
  doNotPlayTitle: string;
}) {
  return (
    <>
      <PlaylistHeaderSkeleton isAdmin />
      <PlaylistAlertSkeleton />
      <SongsCardsSkeleton mustPlayTitle={mustPlayTitle} doNotPlayTitle={doNotPlayTitle} />
    </>
  );
}

// The client panel shows the same pieces in a different order (alert first), without the lock toggle
export function PlaylistHeaderSkeleton({ isAdmin }: { isAdmin: boolean }) {
  return (
    <Card size="md">
      <div className="flex min-w-0 flex-col gap-5">
        {/* event type, event name, status badge + date tile */}
        <CardHeader className="flex flex-row items-center justify-between gap-4">
          <div className="flex min-w-0 flex-col gap-2">
            <SubSkeleton className="h-4 w-32" />
            <Skeleton className="h-7.5 w-56 lg:h-8.5" />
            <Skeleton className="h-6 w-24 rounded-full" />
          </div>
          <Skeleton className="hidden h-24 w-20 shrink-0 rounded-xl sm:block" />
        </CardHeader>
        <CardContent>
          <div className="flex flex-row flex-wrap gap-x-4 gap-y-2">
            <SubSkeleton className="h-5 w-36" />
            <SubSkeleton className="h-5 w-32" />
          </div>
        </CardContent>
      </div>
      <CardFooter className="mx-(--card-spacing) flex-col items-stretch gap-3 border-t px-0 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Skeleton className="h-9 w-full sm:w-44" />
          <Skeleton className="h-9 w-full sm:w-32" />
        </div>
        {isAdmin && <Skeleton className="h-9 w-full sm:w-36" />}
      </CardFooter>
    </Card>
  );
}

// open / locked alert
export function PlaylistAlertSkeleton() {
  return <SubSkeleton className="h-12 w-full rounded-xl" />;
}

export function SongsCardsSkeleton({
  mustPlayTitle,
  doNotPlayTitle,
}: {
  mustPlayTitle: string;
  doNotPlayTitle: string;
}) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {[
        { title: mustPlayTitle, icon: <Music2Icon /> },
        { title: doNotPlayTitle, icon: <BanIcon /> },
      ].map(({ title, icon }) => (
        <Card key={title} size="md" className="min-h-85 md:flex-1">
          <GeneralCardHeader title={title} icon={icon} />
          {/* song search */}
          <CardContent>
            <Skeleton className="h-11 w-full" />
          </CardContent>
          <CardFooter className="mx-(--card-spacing) flex-col items-stretch gap-3 border-t px-0">
            {Array.from({ length: SONG_ROWS }).map((_, index) => (
              <div key={index} className="flex flex-row items-center gap-3">
                <Skeleton className="size-10 shrink-0 rounded-md" />
                <div className="flex flex-1 flex-col gap-1">
                  <Skeleton className="h-4.5 w-40" />
                  <SubSkeleton className="h-4 w-24" />
                </div>
              </div>
            ))}
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
