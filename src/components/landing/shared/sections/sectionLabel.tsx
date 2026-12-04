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
  const isCenter = position === "center";

  return (
    <div className={cn("text-primary mb-5 flex items-center gap-3", animation)}>
      {/* centered: both lines fade out away from the text; left: the line fades towards the text */}
      {decoration && (
        <span
          className={cn(
            "from-primary block h-px w-8 from-20% to-transparent",
            isCenter ? "bg-linear-to-l" : "bg-linear-to-r",
          )}
        />
      )}
      <p
        className={cn(
          "text-[12.5px] font-medium tracking-[3px] uppercase md:text-[13px]",
          textStyle,
        )}
      >
        {children}
      </p>
      {decoration && isCenter && (
        <span className="from-primary block h-px w-8 bg-linear-to-r from-20% to-transparent" />
      )}
    </div>
  );
}
