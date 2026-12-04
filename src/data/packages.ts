import "server-only";

import { adminCheck } from "@/lib/auth-helpers";
import { db } from "@/lib/db";

// The DJ's packages (Settings → Packages and the event form), in the order they were added
export async function getPackages() {
  await adminCheck();

  return await db.package.findMany({
    orderBy: { createdAt: "asc" },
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
  });
}

export type PackageItem = Awaited<ReturnType<typeof getPackages>>[number];
