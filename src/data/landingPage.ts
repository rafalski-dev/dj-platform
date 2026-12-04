import "server-only";
import { db } from "@/lib/db";
import { navItems } from "@/constants/navigations";

// The offer cards – no packages means no Offer section on the landing page
export async function getPackageList() {
  return await db.package.findMany({
    select: {
      id: true,
      namePl: true,
      nameEn: true,
      descriptionPl: true,
      descriptionEn: true,
      featuresPl: true,
      featuresEn: true,
      isFeatured: true,
    },
    orderBy: { createdAt: "asc" },
  });
}

export type OfferPackage = Awaited<ReturnType<typeof getPackageList>>[number];

// The landing nav and footer links – without packages there is no Offer section to link to
export async function getLandingNavItems() {
  const hasPackages = (await db.package.count()) > 0;
  return hasPackages ? navItems : navItems.filter((item) => item.navKey !== "offer");
}

export async function getAddonList() {
  return await db.addon.findMany({
    select: { id: true, nameEn: true, namePl: true },
    orderBy: { createdAt: "asc" },
  });
}
