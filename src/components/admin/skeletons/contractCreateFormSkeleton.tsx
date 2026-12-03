import { GeneralCardHeader } from "@/components/admin/shared/generalCardHeader";
import { Card, CardContent, CardFooter } from "@/components/ui/shadcn/card";
import { Skeleton, SubSkeleton } from "@/components/ui/shadcn/skeleton";

function FieldSkeleton() {
  return (
    <div className="flex flex-col gap-2">
      <SubSkeleton className="h-5 w-24" />
      <Skeleton className="h-11 w-full" />
    </div>
  );
}

// Mirrors the create contract card before a client is picked: client, event hint, price
export function ContractCreateFormSkeleton({ cardTitle }: { cardTitle: string }) {
  return (
    <Card size="md">
      <GeneralCardHeader title={cardTitle} />
      <CardContent className="flex flex-col gap-5">
        <FieldSkeleton />
        <div className="flex flex-col gap-2">
          <SubSkeleton className="h-5 w-24" />
          <SubSkeleton className="h-5 w-56" />
        </div>
        <FieldSkeleton />
      </CardContent>
      <CardFooter className="justify-end">
        <Skeleton className="h-8 w-36" />
      </CardFooter>
    </Card>
  );
}
