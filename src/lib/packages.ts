type PackageTexts = {
  namePl: string;
  nameEn: string | null;
  descriptionPl?: string | null;
  descriptionEn?: string | null;
  featuresPl?: string[];
  featuresEn?: string[];
};

// The English texts are optional – the Polish ones are shown when they're missing (like add-ons)
export function getPackageTexts(item: PackageTexts, locale: string) {
  const isEn = locale === "en";

  return {
    name: (isEn && item.nameEn) || item.namePl,
    description: (isEn && item.descriptionEn) || item.descriptionPl || null,
    features: isEn && item.featuresEn?.length ? item.featuresEn : (item.featuresPl ?? []),
  };
}
