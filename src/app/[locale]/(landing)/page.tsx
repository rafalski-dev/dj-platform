import { Chatbot } from "@/components/landing/layout/chatbot/chatbotButton";
import { About } from "@/components/landing/sections/about/about";
import { Contact } from "@/components/landing/sections/contact/contact";
import { FAQ } from "@/components/landing/sections/faq/faq";
import { Gallery } from "@/components/landing/sections/gallery";
import { Hero } from "@/components/landing/sections/hero";
import { Newsletter } from "@/components/landing/sections/newsletter/newsletter";
import { Offer } from "@/components/landing/sections/offer/offer";
import { Process } from "@/components/landing/sections/process/process";
import { Reviews } from "@/components/landing/sections/reviews/reviews";
import { InquiryProvider } from "@/components/landing/shared/inquiryProvider";
import { getSiteConfig } from "@/data/site";
import { routing } from "@/i18n/routing";
import type { Metadata } from "next";

// hreflang + canonical – Google shows each language its own home page
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const [{ locale }, { url }] = await Promise.all([params, getSiteConfig()]);
  // the default language has no prefix (routing.ts – "as-needed")
  const homeUrl = (lang: string) => (lang === routing.defaultLocale ? url : `${url}/${lang}`);

  return {
    alternates: {
      canonical: homeUrl(locale),
      languages: { en: homeUrl("en"), pl: homeUrl("pl"), "x-default": url },
    },
  };
}

export default function Home() {
  return (
    <main>
      <InquiryProvider>
        <Chatbot />
        <Hero />
        <About />
        <Offer />
        <Process />
        <Gallery />
        <Reviews />
        <FAQ />
        <Newsletter />
        <Contact />
      </InquiryProvider>
    </main>
  );
}
