import { PackagesList } from "@/components/admin/sections/settings/packages/packagesList";
import { getPackages } from "@/data/packages";

export default async function Packages() {
  const packages = await getPackages();

  return (
    <div className="flex w-full flex-col items-center">
      <PackagesList packages={packages} />
    </div>
  );
}
