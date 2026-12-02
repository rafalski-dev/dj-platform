// Add-ons have an optional English name – the Polish one is shown when it's missing
export function getAddonName(addon: { namePl: string; nameEn: string | null }, locale: string) {
  return (locale === "en" && addon.nameEn) || addon.namePl;
}
