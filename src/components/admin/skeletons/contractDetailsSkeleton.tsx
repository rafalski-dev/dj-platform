import { GeneralCardHeader } from "@/components/admin/shared/generalCardHeader";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/shadcn/card";
import { Skeleton, SubSkeleton } from "@/components/ui/shadcn/skeleton";
import { cn } from "@/lib/utils";
import { ListChecksIcon } from "lucide-react";

// Same as ContractStepper: created, sent, signed, accepted
const STEPS = 4;

// Mirrors the contract page: ContractHeader + ContractStepper
export function ContractDetailsSkeleton({ stepperTitle }: { stepperTitle: string }) {
  return (
    <>
      <Card size="md">
        <div className="flex w-full min-w-0 flex-col gap-5">
          {/* event type, contract number, event name, status badge */}
          <CardHeader className="flex flex-col gap-2">
            <SubSkeleton className="h-4 w-20" />
            <Skeleton className="h-7.5 w-56 lg:h-8.5" />
            <SubSkeleton className="h-5 w-40" />
            <Skeleton className="h-6 w-24 rounded-full" />
          </CardHeader>
          {/* dates (created, event) */}
          <CardContent>
            <div className="flex flex-row flex-wrap gap-x-4 gap-y-2">
              <SubSkeleton className="h-5 w-36" />
              <SubSkeleton className="h-5 w-40" />
            </div>
          </CardContent>
        </div>
        {/* preview + edit on the left, delete on the right */}
        <CardFooter className="mx-(--card-spacing) flex-col items-stretch gap-3 border-t px-0 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Skeleton className="h-9 w-full sm:w-36" />
            <Skeleton className="h-9 w-full sm:w-28" />
          </div>
          <Skeleton className="h-9 w-full sm:w-28" />
        </CardFooter>
      </Card>

      <Card size="md">
        <GeneralCardHeader title={stepperTitle} icon={<ListChecksIcon />} />
        <CardContent>
          <ol className="flex flex-col">
            {Array.from({ length: STEPS }).map((_, index) => {
              const isLast = index === STEPS - 1;
              return (
                <li key={index} className="flex flex-row gap-4">
                  <div className="flex flex-col items-center">
                    <SubSkeleton className="size-8 shrink-0 rounded-full" />
                    {!isLast && <span className="bg-border-strong my-1 min-h-6 w-px flex-1" />}
                  </div>
                  <div className={cn("flex flex-col gap-1 pt-1", !isLast && "pb-6")}>
                    <Skeleton className="h-5 w-32" />
                    <SubSkeleton className="h-4.5 w-44" />
                  </div>
                </li>
              );
            })}
          </ol>
        </CardContent>
      </Card>
    </>
  );
}
