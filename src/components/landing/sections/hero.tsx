import { Wrapper } from "@/components/shared/wrapper";
import { SectionLabel } from "@/components/landing/shared/sections/sectionLabel";
import { SectionDescription } from "@/components/landing/shared/sections/sectionDescription";
import { StarIcon } from "@/components/ui/icons/starIcon";
import { getTranslations } from "next-intl/server";
import { getSiteConfig } from "@/data/site";
import { CustomImage } from "@/components/landing/shared/customImage";
import { BgGlowOrb } from "@/components/ui/decorations/glowOrbs";
import { Section } from "@/components/landing/shared/sections/section";
import heroImg from "@/assets/images/hero.jpg";
import { HeroDateCheck } from "./heroDateCheck";
import { ShinyText } from "@/components/ui/decorations/shinyText";

export async function Hero() {
  const [t, siteConfig] = await Promise.all([getTranslations("LandingPage"), getSiteConfig()]);

  return (
    <Section className="relative pt-25 pb-16 md:pt-35 md:pb-24 lg:flex lg:min-h-[min(100dvh,980px)] lg:items-center lg:pt-24 lg:pb-12">
      <BgGlowOrb
        position="bottom-[-15%] left-[-5%] 3xl:left-[17%]"
        size="43"
        maxSize="850"
        baseOpacity="0.08"
        animationDuration="40"
      />
      <Wrapper>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-12">
          <div className="flex w-full flex-col lg:w-1/2">
            <SectionLabel animation="animate-rise">{t("Hero.sectionLabel")}</SectionLabel>
            <h1 className="animate-rise mb-6 max-w-150 text-[44px]/13 delay-80 md:text-[54px]/13 lg:mt-2 lg:text-[68px]/20">
              <ShinyText
                color="var(--foreground)"
                shineColor="var(--primary)"
                speed={6}
                delay={0}
                shineWidth={80}
                easing="linear"
                yoyo
              >
                {t("Hero.title", { city: siteConfig.city })}
              </ShinyText>
            </h1>
            <div className="animate-rise delay-160">
              <div className="max-w-140 md:hidden">
                <SectionDescription className="mb-8 text-[18px]/8 md:text-[19px]">
                  {t("Hero.sectionDescriptionNarrow")}
                </SectionDescription>
              </div>
              <div className="hidden md:block md:max-w-160">
                <SectionDescription className="mb-7 text-[18px]/8 md:text-[19px]">
                  {t("Hero.sectionDescriptionWide")}
                </SectionDescription>
              </div>
            </div>
            <div className="animate-rise delay-240 lg:mt-2">
              <HeroDateCheck />
            </div>
            <div className="animate-rise mt-6 flex items-center delay-320 md:gap-2">
              <div className="mr-2 flex gap-0.75">
                {Array(5)
                  .fill(null)
                  .map((_, index) => {
                    return <StarIcon className="text-gold-light" size={15} key={index} />;
                  })}
              </div>
              <div className="text-popover-foreground flex gap-1">
                {/* same numbers as the About stats – changed in one place */}
                {t("Hero.rating")} {t("About.stats.feedback.number")}{" "}
                <span className="hidden md:inline">{t("Hero.and")}</span>
                <span className="text-foreground/85 ml-1">{t("About.stats.events.number")}</span>
                {t("Hero.events")}
              </div>
            </div>
          </div>
          <div className="animate-rise w-full delay-200 lg:w-1/2">
            <CustomImage
              src={heroImg}
              alt={t("Hero.imageAlt")}
              preload
              ratio="aspect-3/2"
              sizes="(max-width: 1024px) 100vw, 50vw"
              contrast="contrast-105"
            />
          </div>
        </div>
      </Wrapper>
    </Section>
  );
}
