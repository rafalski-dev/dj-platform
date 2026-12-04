"use client";

import { Button } from "@/components/ui/shadcn/button";
import { FEATURE_ICON_SIZE, VISIBLE_FEATURES_COUNT } from "@/constants/offer";
import { CheckIcon, ChevronDown, ChevronUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { cn } from "@/lib/utils";

type OfferCardFeatureListProps = {
  features: string[];
  // the wide card (only package) – two columns from lg
  isWide?: boolean;
};

export function OfferCardFeatureList({ features, isWide = false }: OfferCardFeatureListProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const t = useTranslations("LandingPage.Offer");
  const hasMore = features.length > VISIBLE_FEATURES_COUNT;

  return (
    <div className="flex flex-col items-center gap-2">
      <ul
        aria-label={t("included")}
        className={cn("flex w-full flex-col", isWide && "lg:grid lg:grid-cols-2 lg:gap-x-8")}
      >
        {(isExpanded ? features : features.slice(0, VISIBLE_FEATURES_COUNT)).map(
          (feature, index) => (
            <li key={index} className="border-border flex items-center gap-3 border-t py-3">
              <span className="text-accent-foreground bg-popover-foreground/30 rounded-full p-1">
                <CheckIcon size={FEATURE_ICON_SIZE} />
              </span>
              <span className="text-foreground/90 text-[14px] font-extralight tracking-wide">
                {feature}
              </span>
            </li>
          ),
        )}
      </ul>

      {hasMore && (
        <Button
          onClick={() => setIsExpanded((prev) => !prev)}
          variant="ghost"
          size="xs"
          className="text-accent-foreground hover:text-accent-foreground/85 w-fit"
        >
          {isExpanded ? (
            <>
              {t("btnShowLess")}
              <ChevronUp />
            </>
          ) : (
            <>
              {t("btnShowMore")}
              <ChevronDown />
            </>
          )}
        </Button>
      )}
    </div>
  );
}
