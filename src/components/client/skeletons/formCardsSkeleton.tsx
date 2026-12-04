import { GeneralCardHeader } from "@/components/admin/shared/generalCardHeader";
import { Card, CardContent } from "@/components/ui/shadcn/card";
import { Skeleton, SubSkeleton } from "@/components/ui/shadcn/skeleton";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export type FormCardSkeletonProps = {
  title: string;
  icon: ReactNode;
  // fields per row, e.g. [2, 1] = two fields side by side (from md), then one full-width field
  rows: number[];
};

// The client forms (My details, Time and Place, Wedding, Add-ons) are all a stack of cards with
// fields and a save button below – the card titles are known up front, only the fields pulse
export function FormCardsSkeleton({
  cards,
  className,
}: {
  cards: FormCardSkeletonProps[];
  className?: string;
}) {
  return (
    <div className={cn("flex w-full flex-col gap-5", className)}>
      {cards.map(({ title, icon, rows }) => (
        <Card key={title} size="sm">
          <GeneralCardHeader title={title} icon={icon} />
          <CardContent className="flex flex-col gap-3">
            {rows.map((fields, rowIndex) => (
              <div key={rowIndex} className="flex flex-col gap-3 md:flex-row">
                {Array.from({ length: fields }).map((_, fieldIndex) => (
                  <div key={fieldIndex} className="flex flex-1 flex-col gap-2">
                    <SubSkeleton className="h-5 w-24" />
                    <Skeleton className="h-11 w-full" />
                  </div>
                ))}
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
      {/* save button */}
      <Skeleton className="h-11 w-32 self-end md:h-12" />
    </div>
  );
}
