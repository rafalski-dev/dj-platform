import { cn } from "@/lib/utils";

type SectionProps = {
  children: React.ReactNode;
  anchorLink?: string;
  className?: string;
};

export function Section({ children, className, anchorLink, ...props }: SectionProps) {
  return (
    <section
      id={anchorLink}
      className={cn(
        `border-border w-full scroll-mt-18 border-t py-16 md:py-24 lg:py-32`,
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
