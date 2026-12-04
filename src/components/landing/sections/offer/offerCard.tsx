import { buttonVariants } from "@/components/ui/shadcn/button";
import { OfferPackage } from "@/data/landingPage";
import { getLocale, getTranslations } from "next-intl/server";
import { OfferCardFeatureList } from "./offerCardFeaturesList";
import { Link } from "@/i18n/navigation";
import { getPackageTexts } from "@/lib/packages";
import { cn } from "@/lib/utils";

type OfferCardProps = {
  item: OfferPackage;
  // the only package – from md: name, description and button on the left, the list on the right
  isWide?: boolean;
};

export async function OfferCard({ item, isWide = false }: OfferCardProps) {
  const [t, nav, locale] = await Promise.all([
    getTranslations("LandingPage.Offer"),
    getTranslations("LandingPage.Navigation"),
    getLocale(),
  ]);
  const { name, description, features } = getPackageTexts(item, locale);
  // "most popular" only makes sense next to other packages – the wide card is the only one
  const isHighlighted = item.isFeatured && !isWide;

  const header = (
    <header>
      <h3 className="text-primary mb-2 text-[32px]">{name}</h3>
      {description && (
        <p className="text-popover-foreground text-[14px] font-light">{description}</p>
      )}
    </header>
  );

  const button = (
    <footer className="mt-auto">
      <Link
        href={{ pathname: "/", hash: nav("navPaths.contact") }}
        className={buttonVariants({ variant: "outline", className: "w-full" })}
      >
        {t("primaryButton")}
      </Link>
    </footer>
  );

  return (
    <article
      className={cn(
        "bg-card relative flex h-full flex-col gap-6 rounded-4xl border px-6 py-8 md:p-6",
        isWide && "md:grid md:grid-cols-[2fr_3fr] md:gap-10 md:p-10",
        isHighlighted ? "border-accent/55 shadow-accent/50 shadow-xl/30" : "border-border",
      )}
    >
      {isHighlighted && (
        <span className="bg-gold-gradient text-background shadow-accent/50 absolute top-0 left-[50%] flex h-7.5 -translate-x-1/2 -translate-y-1/2 items-center rounded-md px-4 text-[12.5px] font-semibold tracking-wider uppercase shadow-lg/50">
          {t("mostPopular")}
        </span>
      )}
      {isWide ? (
        <>
          <div className="flex flex-col gap-6">
            {header}
            {button}
          </div>
          {features.length > 0 && <OfferCardFeatureList features={features} isWide />}
        </>
      ) : (
        <>
          {header}
          {features.length > 0 && <OfferCardFeatureList features={features} />}
          {button}
        </>
      )}
    </article>
  );
}
