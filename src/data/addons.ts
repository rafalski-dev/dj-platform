import "server-only";

import { adminCheck } from "@/lib/auth-helpers";
import { db } from "@/lib/db";

// The DJ's add-ons price list (Settings → Add-ons), in the order they were added
export async function getAddons() {
  await adminCheck();

  return await db.addon.findMany({
    orderBy: { createdAt: "asc" },
    select: {
      id: true,
      namePl: true,
      nameEn: true,
      descriptionPl: true,
      descriptionEn: true,
      price: true,
    },
  });
}

export type AddonItem = Awaited<ReturnType<typeof getAddons>>[number];
