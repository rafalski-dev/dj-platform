import { SectionDescription } from "@/components/landing/shared/sections/sectionDescription";
import { cn } from "@/lib/utils";

type ContactFormStatusProps = {
  icon: React.ReactNode;
  // colors of the icon circle – green for sent, red for a busy date
  iconClassName: string;
  title: string;
  description: string | null;
  // the buttons under the text
  children: React.ReactNode;
  ref?: React.Ref<HTMLDivElement>;
};

// The card that replaces the contact form after sending or when the date is busy
export function ContactFormStatus({
  icon,
  iconClassName,
  title,
  description,
  children,
  ref,
}: ContactFormStatusProps) {
  return (
    <div
      ref={ref}
      role="status"
      className="border-border-strong bg-card flex w-full flex-col items-center justify-center rounded-2xl border p-5 py-12 md:p-6 md:py-20 lg:p-7 lg:py-10"
    >
      <span className={cn("mb-4 rounded-full border p-3.5 md:mb-5", iconClassName)}>{icon}</span>
      <p className="mb-2 text-center font-serif text-[33px]/11 md:mb-3 md:text-[38px]/12 lg:mb-4">
        {title}
      </p>
      <SectionDescription className="text-center text-[16px]">{description}</SectionDescription>
      <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">{children}</div>
    </div>
  );
}
