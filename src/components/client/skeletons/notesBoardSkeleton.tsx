import { Card, CardContent, CardHeader } from "@/components/ui/shadcn/card";
import { Skeleton, SubSkeleton } from "@/components/ui/shadcn/skeleton";
import { NotebookPenIcon } from "lucide-react";

const NOTES = 3;

// Mirrors NotesBoard: header with the "new note" button, then a few notes
export function NotesBoardSkeleton({ title }: { title: string }) {
  return (
    <Card size="md">
      <CardHeader className="flex flex-row items-center justify-between gap-3">
        <h2 className="flex items-center gap-2.5 text-[24px]">
          <span className="text-accent-foreground [&>svg]:size-5" aria-hidden="true">
            <NotebookPenIcon />
          </span>
          {title}
        </h2>
        <Skeleton className="h-8 w-32" />
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {Array.from({ length: NOTES }).map((_, index) => (
          <div key={index} className="bg-foreground/5 flex flex-col gap-2 rounded-xl p-4">
            <SubSkeleton className="h-4 w-40" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-2/3" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
