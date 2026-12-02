import "server-only";
import { db } from "@/lib/db";

export async function getAddonList() {
  return await db.addon.findMany({
    select: { id: true, nameEn: true, namePl: true },
    orderBy: { createdAt: "asc" },
  });
}
