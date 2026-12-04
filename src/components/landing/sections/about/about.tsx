import { siteConfig } from "@/config/site";
import { Section } from "@/components/landing/shared/sections/section";
import { SectionDescription } from "@/components/landing/shared/sections/sectionDescription";
import { SectionLabel } from "@/components/landing/shared/sections/sectionLabel";
import { SectionTitle } from "@/components/landing/shared/sections/sectionTitle";
import { Wrapper } from "@/components/shared/wrapper";
import { getTranslations } from "next-intl/server";
import { AboutCardsList } from "./aboutCardsList";
import { CustomImage } from "@/components/landing/shared/customImage";
import aboutImg from "@/assets/images/about.jpg";

const aboutCardsData: string[] = ["experience", "events", "feedback", "reliability"];

export async function About() {
  const t = await getTranslations("LandingPage.About");
  return (
    <Section anchorLink={t("id")}>
      <Wrapper>
        <div className="flex flex-col gap-12 lg:gap-18">
          <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
            <div className="animate-rise w-full delay-200 lg:w-1/2">
              <CustomImage
                src={aboutImg}
                alt={t("imageAlt")}
                ratio="aspect-3/2"
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="eager"
                contrast="contrast-105"
                hue="hue-rotate-8"
              />
            </div>
            <div className="lg:w-1/2">
              <SectionLabel animation="animate-rise">{t("sectionLabel")}</SectionLabel>
              <SectionTitle className="max-w-120 md:max-w-150" animation="animate-rise delay-80">
                {t("sectionTitle")}
              </SectionTitle>
              <div className="animate-rise mb-7 flex flex-col gap-5 delay-160">
                <SectionDescription className="md:max-w-150 lg:max-w-full">
                  {t("sectionDescriptionFirst")}
                </SectionDescription>
                <SectionDescription className="md:max-w-150 lg:max-w-full">
                  {t("sectionDescriptionSecond")}
                </SectionDescription>
              </div>
              <SectionLabel
                textStyle="font-serif text-[24px] tracking-[2px] capitalize italic font-thin md:text-[24px] lg:text-[24px]"
                animation="animate-rise delay-240"
              >
                {siteConfig.fullName}
              </SectionLabel>
            </div>
          </div>
          <AboutCardsList itemsList={aboutCardsData} t={t} />
        </div>
      </Wrapper>
    </Section>
  );
}
