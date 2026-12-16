import { clientItems } from "@/constants/navigations";
import { getLandingNavItems } from "@/data/landingPage";
import { Logo } from "@/components/shared/logo";
import { Wrapper } from "@/components/shared/wrapper";
import { FooterSection } from "./footerSection";
import { getSocialMedia } from "@/constants/socialMedia";
import { getTranslations } from "next-intl/server";
import { FooterSocialSection } from "./footerSocialSection";
import { getSiteConfig } from "@/data/site";
import { getCurrentYear } from "@/lib/utils";

// landing – full footer; privacy (terms, privacy policy) – no description and no section links,
// an empty cell keeps the client and social columns where they are on the landing
export async function Footer({ variant = "landing" }: { variant?: "landing" | "privacy" }) {
  const isLanding = variant === "landing";
  const [t, navItems, siteConfig] = await Promise.all([
    getTranslations("LandingPage.Footer"),
    isLanding ? getLandingNavItems() : [],
    getSiteConfig(),
  ]);
  const socialMedia = getSocialMedia(siteConfig.socialMedia);

  return (
    <footer className="border-border border-t pt-15 pb-8">
      <Wrapper>
        <div className="flex flex-col gap-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-[40%_1fr_1fr_1fr]">
            <div className="flex w-full flex-col gap-4">
              <Logo href="/" iconSize={28} className="text-[28px] lg:text-[32px]" />
              {isLanding && (
                <p className="text-popover-foreground max-w-75 text-[14.5px] lg:text-base">
                  {t("description")}
                </p>
              )}
            </div>
            {isLanding ? <FooterSection title={t("navTitle")} linksList={navItems} /> : <div />}
            <FooterSection title={t("clientTitle")} linksList={clientItems} />
            {socialMedia.length > 0 && (
              <FooterSocialSection title={t("socialTitle")} linksList={socialMedia} />
            )}
          </div>
          <div className="border-border text-popover-foreground flex justify-between border-t pt-7">
            <p className="text-sm">
              {t("developerCredit")} <span className="text-gold-dark">Jakub Rafalski</span>
            </p>
            <p className="hidden text-sm lg:block">{`© ${getCurrentYear()} ${siteConfig.name}. ${t("rights")}`}</p>
          </div>
        </div>
      </Wrapper>
    </footer>
  );
}
