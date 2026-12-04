import { Card, CardContent, CardHeader } from "@/components/ui/shadcn/card";
import { Skeleton, SubSkeleton } from "@/components/ui/shadcn/skeleton";
import { FileTextIcon } from "lucide-react";

// Mirrors ContractCard – the download and upload tiles look the same whether the contract
// was sent or not, so one skeleton covers both states
export function ContractCardSkeleton({ title }: { title: string }) {
  return (
    <Card size="md" className="ring-border-strong gap-4">
      <CardHeader>
        <h2 className="flex items-center gap-2.5 text-[24px]">
          <span className="text-accent-foreground [&>svg]:size-5" aria-hidden="true">
            <FileTextIcon />
          </span>
          {title}
        </h2>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {Array.from({ length: 2 }).map((_, index) => (
          <div
            key={index}
            className="border-border-strong flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed p-4"
          >
            <Skeleton className="size-12 rounded-full" />
            <div className="flex flex-col items-center gap-1">
              <Skeleton className="h-6 w-40" />
              <SubSkeleton className="h-5 w-56" />
            </div>
            <Skeleton className="h-9 w-36" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
