import { buttonVariants } from "@/components/ui/shadcn/button";
import { Card } from "@/components/ui/shadcn/card";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { Pathname } from "@/types/navigation";
import { ArrowRightIcon, CheckIcon } from "lucide-react";

type OverviewTaskCardProps = {
  label: string;
  title: string;
  description: string;
  // no action – the step waits for the DJ, there is nothing for the client to do yet
  action?: { label: string; pathname: Pathname };
  done?: boolean;
};

// One step for the client – a short summary and a link to the page where it's done.
// An open step stands out (gold ring and tint); a done one steps back (muted, quieter edit link)
// but stays on the page, so the client sees what's finished.
export function OverviewTaskCard({
  label,
  title,
  description,
  action,
  done,
}: OverviewTaskCardProps) {
  return (
    <Card
      size="md"
      className={cn(
        "transition-colors duration-200",
        done ? "ring-border bg-card/40 shadow-none" : "ring-gold-light/40 bg-primary/5",
      )}
    >
      {/* mobile: button under the text; from sm: text left, button right */}
      <div className="flex h-full flex-col items-start gap-4 px-(--card-spacing) sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3">
          <p
            className={cn(
              "flex items-center gap-2 text-xs tracking-widest uppercase",
              done ? "text-accent" : "text-muted-foreground",
            )}
          >
            {done && (
              <span className="bg-accent/15 flex size-5 items-center justify-center rounded-full">
                <CheckIcon className="size-3" strokeWidth={2.5} />
              </span>
            )}
            {label}
          </p>
          <p className={cn("font-serif text-[26px]/none", done && "text-muted-foreground")}>
            {title}
          </p>
          <p
            className={cn(
              "text-[15px] font-light",
              done ? "text-muted-foreground/70" : "text-muted-foreground",
            )}
          >
            {description}
          </p>
        </div>
        {/* a real button look – it's clear the card takes you to another page */}
        {action && (
          <Link
            href={action.pathname}
            className={buttonVariants({
              variant: done ? "ghost" : "default",
              className: "shrink-0",
            })}
          >
            {action.label}
            {!done && <ArrowRightIcon />}
          </Link>
        )}
      </div>
    </Card>
  );
}
