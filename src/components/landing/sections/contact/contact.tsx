import { Section } from "@/components/landing/shared/sections/section";
import { SectionDescription } from "@/components/landing/shared/sections/sectionDescription";
import { SectionLabel } from "@/components/landing/shared/sections/sectionLabel";
import { SectionTitle } from "@/components/landing/shared/sections/sectionTitle";
import { Wrapper } from "@/components/shared/wrapper";
import { CONTACT_FORM_ID, getContactDetails } from "@/constants/contact";
import { getSiteConfig } from "@/data/site";
import { getTranslations } from "next-intl/server";
import { ContactList } from "./contactList";
import { ContactFormContainer } from "./contactFormContainer";

export async function Contact() {
  const [t, siteConfig] = await Promise.all([
    getTranslations("LandingPage.Contact"),
    getSiteConfig(),
  ]);
  const contactDetails = getContactDetails(siteConfig);
  return (
    <Section anchorLink={t("id")}>
      <Wrapper>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <div className="flex flex-col items-start lg:w-1/2">
            <SectionLabel>{t("sectionLabel")}</SectionLabel>
            <SectionTitle>{t("sectionTitle")}</SectionTitle>
            <SectionDescription>{t("sectionDescription")}</SectionDescription>
            {/* desktop: contacts under the text */}
            <div className="mt-8 hidden w-full lg:block">
              <ContactList listData={contactDetails} />
            </div>
          </div>
          <div className="flex flex-col gap-3 lg:w-1/2">
            {/* scroll-mt – so the fixed header doesn't cover the form */}
            <div id={CONTACT_FORM_ID} className="scroll-mt-24">
              <ContactFormContainer />
            </div>
            {/* mobile: contacts under the form */}
            <div className="lg:hidden">
              <ContactList listData={contactDetails} />
            </div>
          </div>
        </div>
      </Wrapper>
    </Section>
  );
}
