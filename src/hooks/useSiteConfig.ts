import { SiteConfigContext } from "@/context/siteConfigContext";
import { useContext } from "react";

// The DJ's name and contact in client components – server components call getSiteConfig() instead
export function useSiteConfig() {
  const siteConfig = useContext(SiteConfigContext);
  if (!siteConfig) throw new Error("Context is provided incorrectly");
  return siteConfig;
}
