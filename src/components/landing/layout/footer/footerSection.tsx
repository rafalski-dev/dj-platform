import { NavItem } from "@/types/navigation";
import { FooterLink } from "./footerLink";
import { getTranslations } from "next-intl/server";

type FooterSectionProps = {
  title: string;
  linksList: NavItem[];
};

export async function FooterSection({ title, linksList }: FooterSectionProps) {
  const t = await getTranslations("LandingPage.Navigation");
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-[20px] lg:text-[22px]">{title}</h3>
      <ul className="flex flex-col gap-3">
        {linksList.map(({ navKey, path }) => (
          <li key={navKey}>
            <FooterLink
              label={t(`navItems.${navKey}`)}
              path={path.startsWith("/") ? path : t(`navPaths.${path}`)}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
