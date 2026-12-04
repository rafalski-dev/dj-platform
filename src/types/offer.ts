export type OfferCardsDataType = {
  cardNameKey: string;
  mostPopular: boolean;
  featuresList: FeatureItem[];
};

export type FeatureItem = {
  featureNameKey: string;
  active: boolean;
};
