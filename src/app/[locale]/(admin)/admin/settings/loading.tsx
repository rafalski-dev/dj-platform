import { SettingsCardSkeleton } from "@/components/admin/skeletons/settingsCardSkeleton";

// settings/layout.tsx (title + tabs) stays on screen – this replaces only the tab's content
export default function Loading() {
  return <SettingsCardSkeleton />;
}
