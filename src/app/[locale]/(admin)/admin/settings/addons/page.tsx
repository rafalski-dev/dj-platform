import { AddonsList } from "@/components/admin/sections/settings/addons/addonsList";
import { getAddons } from "@/data/addons";

export default async function Addons() {
  const addons = await getAddons();

  return (
    <div className="flex w-full flex-col items-center">
      <AddonsList addons={addons} />
    </div>
  );
}
