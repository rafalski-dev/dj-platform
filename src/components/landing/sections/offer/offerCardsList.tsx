import { OfferPackage } from "@/data/landingPage";
import { OfferCard } from "./offerCard";

type OfferCardsListProps = {
  packages: OfferPackage[];
};

// One card per package from Settings → Packages – two or more side by side, always centered
export async function OfferCardsList({ packages }: OfferCardsListProps) {
  // one package – a single narrow card looks lost, so it gets the whole row (text left, list right)
  if (packages.length === 1) {
    return (
      <div className="mx-auto max-w-260">
        <OfferCard item={packages[0]} isWide />
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-12 lg:flex-row lg:flex-wrap lg:justify-center lg:gap-x-8">
      {packages.map((item) => (
        <li key={item.id} className="lg:w-[calc(50%-1rem)] xl:w-[calc((100%-4rem)/3)]">
          <OfferCard item={item} />
        </li>
      ))}
    </ul>
  );
}
