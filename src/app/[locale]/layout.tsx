import "@/styles/globals.css";
import { cormorant, manrope } from "@/components/ui/fonts/fonts";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { getMessages, getTranslations } from "next-intl/server";
import { getSiteConfig } from "@/data/site";
import { SiteConfigProvider } from "@/components/shared/siteConfigProvider";
import { Metadata } from "next";
import { Background } from "@/components/ui/decorations/background";
import { Toaster } from "@/components/ui/shadcn/toast";
import { DemoBanner } from "@/components/shared/demoBanner";
import { appConfig } from "@/config/app";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("Metadata");
  const siteConfig = await getSiteConfig();
  const brand = { name: siteConfig.name, city: siteConfig.city };
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: t("title", brand),
      template: `%s | ${siteConfig.name}`,
    },
    description: t("description", brand),
    // noindex, not a robots.txt block – Google has to crawl a page to see it (see app/robots.ts)
    robots: { index: appConfig.features.indexing, follow: appConfig.features.indexing },
    keywords: t("keywords", brand).split(","),
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    openGraph: {
      type: "website",
      locale: locale === "pl" ? "pl_PL" : "en_US",
      alternateLocale: locale === "pl" ? "en_US" : "pl_PL",
      // the default language has no prefix (routing.ts – "as-needed")
      url: locale === routing.defaultLocale ? siteConfig.url : `${siteConfig.url}/${locale}`,
      siteName: siteConfig.name,
      title: t("title", brand),
      description: t("description", brand),
      images: [
        {
          url: "/og-image.jpg", // 1200x630
          width: 1200,
          height: 630,
          alt: t("ogAlt", brand),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title", brand),
      description: t("description", brand),
      images: ["/og-image.jpg"],
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const [messages, siteConfig] = await Promise.all([getMessages(), getSiteConfig()]);
  return (
    <html
      lang={locale}
      className={cn("dark", appConfig.isDemo && "demo", cormorant.variable, manrope.variable)}
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-full flex-col pt-(--demo-bar)">
        <Background />
        <NextIntlClientProvider messages={messages}>
          <SiteConfigProvider value={siteConfig}>
            <Toaster />
            {appConfig.isDemo && <DemoBanner />}
            {children}
          </SiteConfigProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
