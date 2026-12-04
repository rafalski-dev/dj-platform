import { cn } from "@/lib/utils";

type SectionTitleProps = {
  children: string;
  className?: string;
  // animation classes, e.g. "animate-rise delay-80"
  animation?: string;
};

export function SectionTitle({ children, className, animation }: SectionTitleProps) {
  return (
    <h2
      className={cn(
        "mb-5 text-[34px]/11 md:mb-6 md:text-[38px]/12 lg:text-[54px]/16",
        animation,
        className,
      )}
    >
      {children}
    </h2>
  );
}
