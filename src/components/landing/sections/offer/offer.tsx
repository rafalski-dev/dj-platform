import { getLocale, getTranslations } from "next-intl/server";
import { Section } from "@/components/landing/shared/sections/section";
import { SectionDescription } from "@/components/landing/shared/sections/sectionDescription";
import { SectionLabel } from "@/components/landing/shared/sections/sectionLabel";
import { SectionTitle } from "@/components/landing/shared/sections/sectionTitle";
import { Wrapper } from "@/components/shared/wrapper";
import { OfferCardsList } from "./offerCardsList";
import { offerCardsData } from "@/constants/offer";
import { getAddonName } from "@/lib/addons";
import { getAddonList } from "@/data/landingPage";

export async function Offer() {
  const [locale, t, addonsList] = await Promise.all([
    getLocale(),
    getTranslations("LandingPage.Offer"),
    getAddonList(),
  ]);

  return (
    <Section anchorLink={t("id")}>
      <Wrapper>
        <div className="flex flex-col items-center gap-12">
          <div className="flex w-full flex-col items-center">
            <SectionLabel position="center">{t("sectionLabel")}</SectionLabel>
            <SectionTitle className="text-center md:max-w-110 lg:max-w-140">
              {t("sectionTitle")}
            </SectionTitle>
            <SectionDescription className="text-center md:max-w-150 lg:max-w-180">
              {t("sectionDescription")}
            </SectionDescription>
          </div>
          <div className="w-full">
            <OfferCardsList cardsList={offerCardsData} />
          </div>
          <div className="flex flex-col items-center gap-4 md:max-w-160">
            <p className="text-muted-foreground text-center uppercase">{t("availableAddons")}</p>
            <ul className="flex flex-wrap justify-center">
              {addonsList.map((addon) => {
                const addonItem = getAddonName(addon, locale);
                return (
                  <li
                    key={addon.id}
                    className="border-border bg-secondary m-1.5 flex h-9 items-center rounded-full border px-4"
                  >
                    <p className="text-muted-foreground text-[14px] font-extralight">{addonItem}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Wrapper>
    </Section>
  );
}
