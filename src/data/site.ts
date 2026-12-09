import "server-only";

import { db } from "@/lib/db";
import { cache } from "react";

export type SiteConfig = {
  // the brand – the business name, or the DJ's full name when there is none
  name: string;
  // the header and footer logo – a shorter version of the name, or the name itself
  logoText: string;
  fullName: string;
  // this deployment's address (the same one Better Auth uses)
  url: string;
  email: string;
  phone: string;
  city: string;
  // one line, for the policy pages
  address: string;
  socialMedia: { instagram: string; facebook: string; youtube: string };
};

// A fresh deployment before the DJ fills in Settings → Business details – placeholders that say what's missing
const PLACEHOLDER = {
  name: "Your DJ name",
  logoText: "Your DJ name",
  fullName: "Your DJ name",
  email: "",
  phone: "",
  city: "Your city",
  address: "",
  socialMedia: { instagram: "", facebook: "", youtube: "" },
} satisfies Omit<SiteConfig, "url">;

// The DJ's brand and contact details, from Settings → Business details – the same code serves every DJ,
// only their database differs (nothing about a real client lives in the repo).
// One DJ per deployment, so it's the first admin's record. cache() – one query per request,
// however many components ask for it.
export const getSiteConfig = cache(async (): Promise<SiteConfig> => {
  const url = process.env.BETTER_AUTH_URL ?? "http://localhost:3000";

  const details = await db.businessDetails.findFirst({
    where: { user: { role: "Admin" } },
    orderBy: { createdAt: "asc" },
  });

  if (!details) return { ...PLACEHOLDER, url };

  const fullName = `${details.firstName} ${details.lastName}`.trim();
  const cityLine = [details.postcode, details.city].filter(Boolean).join(" ");

  const name = details.businessName || fullName;

  return {
    name,
    logoText: details.logoText || name,
    fullName,
    url,
    email: details.email,
    phone: details.phone ?? "",
    city: details.city || PLACEHOLDER.city,
    address: [details.streetAndNumber, cityLine].filter(Boolean).join(", "),
    socialMedia: {
      instagram: details.instagramUrl ?? "",
      facebook: details.facebookUrl ?? "",
      youtube: details.youtubeUrl ?? "",
    },
  };
});
