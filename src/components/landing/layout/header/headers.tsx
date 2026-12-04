import { navItems } from "@/constants/navigations";
import { Wrapper } from "@/components/shared/wrapper";
import { NavDesktop, NavMobile } from "./navigations";
import { Logo } from "@/components/shared/logo";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/shadcn/button";
import { ThemeToggle } from "./themeToggle";
import { LanguageToggle } from "./languageToggle";
import { cn } from "@/lib/utils";

export function HeaderLandingpage() {
  return (
    <header className="bg-background/70 border-border fixed top-0 left-0 z-50 w-full border-b backdrop-blur-md">
      <Wrapper>
        <div className="flex items-center justify-between py-4">
          <div className="flex w-full items-center justify-between">
            <Logo href="/" iconSize={22} className="mb-0.75 w-30 text-[24px] lg:text-[20px]" />
            <div className="hidden w-full lg:block">
              <NavDesktop navItems={navItems} />
            </div>
            <div className="lg:hidden">
              <NavMobile navItems={navItems} />
            </div>
          </div>
        </div>
      </Wrapper>
    </header>
  );
}

// The short header of the side pages: logo, back to the main page and the toggles.
// privacy – fixed with a blurred background (long pages scroll under it);
// auth – transparent over the login / register background
export async function HeaderSimple({ variant }: { variant: "privacy" | "auth" }) {
  const t = await getTranslations("LandingPage.Header");
  const isPrivacy = variant === "privacy";

  return (
    <header
      className={cn(
        "top-0 left-0 z-50 w-full",
        isPrivacy
          ? "bg-background/70 border-border fixed border-b backdrop-blur-md"
          : "absolute bg-transparent",
      )}
    >
      <Wrapper>
        <div className="flex items-center justify-between py-4">
          <Logo
            href="/"
            iconSize={22}
            className={cn("mb-0.75 w-30 text-[24px]", isPrivacy && "lg:text-[20px]")}
          />
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className={buttonVariants({ variant: isPrivacy ? "default" : "outline", size: "sm" })}
            >
              {t("mainPageBtn")}
            </Link>
            <ThemeToggle ariaLabel={t("changeTheme")} />
            <LanguageToggle ariaLabel={t("changeLanguage")} />
          </div>
        </div>
      </Wrapper>
    </header>
  );
}
