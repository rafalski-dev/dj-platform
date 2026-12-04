import { FormCardsSkeleton } from "@/components/client/skeletons/formCardsSkeleton";
import { MapPinIcon, PhoneIcon, UserIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

// account/layout.tsx (title + tabs) stays on screen – this replaces only the tab's content
export default async function Loading() {
  const t = await getTranslations("Dashboard.Account.details");

  return (
    <div className="flex w-full flex-col items-center">
      <FormCardsSkeleton
        className="md:max-w-2/3"
        cards={[
          { title: t("personalTitle"), icon: <UserIcon />, rows: [2] },
          { title: t("contactTitle"), icon: <PhoneIcon />, rows: [1, 1] },
          { title: t("addressTitle"), icon: <MapPinIcon />, rows: [1, 2, 2] },
        ]}
      />
    </div>
  );
}
