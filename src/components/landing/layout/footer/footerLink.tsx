import { Link } from "@/i18n/navigation";
import { ComponentProps } from "react";

// label is already translated
type FooterLinkProps = { label: string; path: string };

export function FooterLink({ label, path }: FooterLinkProps) {
  const isAnchor = !path.startsWith("/");
  const className =
    "text-popover-foreground hover:text-accent-foreground/90 text-[14.5px] font-normal transition-colors lg:text-base";

  if (isAnchor)
    return (
      <Link href={{ pathname: "/", hash: path }} className={className}>
        {label}
      </Link>
    );

  return (
    <Link href={path as ComponentProps<typeof Link>["href"]} className={className}>
      {label}
    </Link>
  );
}
