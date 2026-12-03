import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/shadcn/card";
import { Skeleton, SubSkeleton } from "@/components/ui/shadcn/skeleton";

const FIELDS = 3;

// One card for every settings tab – they all are a centered form card with a save button
export function SettingsCardSkeleton() {
  return (
    <div className="flex w-full flex-col items-center">
      <Card size="sm" className="w-full md:max-w-2/3">
        <CardHeader className="flex flex-row items-center gap-3">
          <SubSkeleton className="size-5 rounded-md" />
          <Skeleton className="h-5 w-40" />
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {Array.from({ length: FIELDS }).map((_, index) => (
            <div key={index} className="flex flex-col gap-2">
              <SubSkeleton className="h-5 w-24" />
              <Skeleton className="h-11 w-full" />
            </div>
          ))}
        </CardContent>
        <CardFooter className="justify-end">
          <Skeleton className="h-8 w-28" />
        </CardFooter>
      </Card>
    </div>
  );
}
