import type { SiteConfig } from "@/data/site";
import { createContext } from "react";

export const SiteConfigContext = createContext<SiteConfig | null>(null);
