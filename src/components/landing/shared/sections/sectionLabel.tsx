import { cn } from "@/lib/utils";

type SectionLabelProps = {
  children: string;
  textStyle?: string;
  position?: "center" | "left";
  decoration?: boolean;
  // animation classes, e.g. "animate-rise delay-80"
  animation?: string;
};

export function SectionLabel({
  children,
  textStyle,
  position = "left",
  decoration = true,
  animation,
}: SectionLabelProps) {
  if (position === "center") {
    return (
      <div className={cn("text-primary mb-5 flex items-center gap-3", animation)}>
        {decoration && (
          <span className="from-primary block h-px w-8 bg-linear-to-l from-20% to-transparent"></span>
        )}
        <p
          className={cn(
            "text-[12.5px] font-medium tracking-[3px] uppercase md:text-[13px]",
            textStyle,
          )}
        >
          {children}
        </p>
        {decoration && (
          <span className="from-primary block h-px w-8 bg-linear-to-r from-20% to-transparent"></span>
        )}
      </div>
    );
  }

  return (
    <div className={cn("text-primary mb-5 flex items-center gap-3", animation)}>
      {decoration && (
        <span className="from-primary block h-px w-8 bg-linear-to-r from-20% to-transparent"></span>
      )}
      <p
        className={cn(
          "text-[12.5px] font-medium tracking-[3px] uppercase md:text-[13px]",
          textStyle,
        )}
      >
        {children}
      </p>
    </div>
  );
}
