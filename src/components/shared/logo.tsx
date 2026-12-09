"use client";

import { useSiteConfig } from "@/hooks/useSiteConfig";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import { Href, Pathname } from "@/types/navigation";
import { AudioLines } from "lucide-react";

type LogoProps = {
  iconSize: number;
  className: string;
  href: Pathname;
};

// The logo text from Settings → Business details (the business name when it's empty)
export function Logo({ iconSize, className, href, ...rest }: LogoProps) {
  const { logoText } = useSiteConfig();

  return (
    <Link
      href={{ pathname: href, hash: "top" } as Href}
      className={cn(`flex items-center gap-2 lg:gap-3`, className)}
      {...rest}
    >
      <AudioLines size={iconSize} className="text-accent" />
      <span className="font-serif tracking-wider whitespace-nowrap">{logoText}</span>
    </Link>
  );
}
