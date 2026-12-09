"use client";

import { SiteConfigContext } from "@/context/siteConfigContext";
import type { SiteConfig } from "@/data/site";

// Passes the DJ's details (read on the server) down to client components – see useSiteConfig()
export function SiteConfigProvider({
  value,
  children,
}: {
  value: SiteConfig;
  children: React.ReactNode;
}) {
  return <SiteConfigContext.Provider value={value}>{children}</SiteConfigContext.Provider>;
}
