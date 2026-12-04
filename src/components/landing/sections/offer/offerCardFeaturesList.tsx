"use client";

import { Button } from "@/components/ui/shadcn/button";
import { FEATURE_ICON_SIZE, VISIBLE_FEATURES_COUNT } from "@/constants/offer";
import { CheckIcon, ChevronDown, ChevronUp, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { FeatureItem } from "@/types/offer";

type OfferCardFeatureListProps = {
  cardNameKey: string;
  featuresList: FeatureItem[];
};

export function OfferCardFeatureList({ cardNameKey, featuresList }: OfferCardFeatureListProps) {
  const [numberOfItems, setNumberOfItems] = useState(VISIBLE_FEATURES_COUNT);
  const t = useTranslations("LandingPage.Offer");

  return (
    <div className="flex flex-col items-center gap-2">
      <ul className="flex w-full flex-col">
        {featuresList.slice(0, numberOfItems).map(({ featureNameKey, active }) => {
          return (
            <li
              key={featureNameKey}
              className="border-border flex items-center gap-3 border-t py-3"
            >
              <span className="sr-only">{t(active ? "included" : "notIncluded")}</span>
              <span
                className={cn(
                  "rounded-full p-1",
                  active
                    ? "text-accent-foreground bg-popover-foreground/30"
                    : "text-accent-foreground/30 bg-popover-foreground/15",
                )}
              >
                {active ? <CheckIcon size={FEATURE_ICON_SIZE} /> : <X size={FEATURE_ICON_SIZE} />}
              </span>
              <span
                className={cn(
                  "text-[14px] font-extralight tracking-wide",
                  active ? "text-foreground/90" : "text-accent/40",
                )}
              >
                {t(`cards.${cardNameKey}.features.${featureNameKey}`)}
              </span>
            </li>
          );
        })}
      </ul>

      <Button
        onClick={() =>
          setNumberOfItems((prev) => {
            if (prev === VISIBLE_FEATURES_COUNT) {
              return featuresList.length;
            }
            return VISIBLE_FEATURES_COUNT;
          })
        }
        variant="ghost"
        size="xs"
        className="text-accent-foreground hover:text-accent-foreground/85 w-fit"
      >
        {numberOfItems === VISIBLE_FEATURES_COUNT ? (
          <>
            {t("btnShowMore")}
            <ChevronDown />
          </>
        ) : (
          <>
            {t("btnShowLess")}
            <ChevronUp />
          </>
        )}
      </Button>
    </div>
  );
}
