import { Wrapper } from "../../shared/wrapper";
import { SectionLabel } from "../shared/sections/sectionLabel";
import { SectionDescription } from "../shared/sections/sectionDescription";
import { StarIcon } from "../../ui/icons/starIcon";
import { getTranslations } from "next-intl/server";
import { CustomImage } from "../shared/customImage";
import { BgGlowOrb } from "../../ui/decorations/glowOrbs";
import { Section } from "../shared/sections/section";
import heroImg from "@/assets/images/hero.jpg";
import { HeroDateCheck } from "./heroDateCheck";
import { ShinyText } from "../../ui/decorations/shinyText";

export async function Hero() {
  const t = await getTranslations("LandingPage");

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
            <SectionLabel animation="rise 1s cubic-bezier(.22,.61,.36,1) both">
              {t("Hero.sectionLabel")}
            </SectionLabel>
            <h1
              className="mb-6 max-w-150 text-[44px]/13 md:text-[54px]/13 lg:mt-2 lg:text-[68px]/20"
              style={{ animation: "rise 1s cubic-bezier(.22,.61,.36,1) 0.08s both" }}
            >
              <ShinyText
                color="var(--foreground)"
                shineColor="var(--primary)"
                speed={6}
                delay={0}
                shineWidth={80}
                easing="linear"
                yoyo
              >
                {t("Hero.titleStart")} {t("Hero.titleHighlighted")}
              </ShinyText>
            </h1>
            <div style={{ animation: "rise 1s cubic-bezier(.22,.61,.36,1) 0.16s both" }}>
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
            <div
              className="lg:mt-2"
              style={{ animation: "rise 1s cubic-bezier(.22,.61,.36,1) 0.24s both" }}
            >
              <HeroDateCheck />
            </div>
            <div
              className="mt-6 flex items-center md:gap-2"
              style={{ animation: "rise 1s cubic-bezier(.22,.61,.36,1) 0.32s both" }}
            >
              <div className="mr-2 flex gap-0.75">
                {Array(5)
                  .fill(null)
                  .map((_, index) => {
                    return <StarIcon color="#ebd3a0" size={15} key={index} />;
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
          <div
            className="w-full lg:w-1/2"
            style={{ animation: "rise 1s cubic-bezier(.22,.61,.36,1) 0.2s both" }}
          >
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
