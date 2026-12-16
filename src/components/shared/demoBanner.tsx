import { getTranslations } from "next-intl/server";
import { Wrapper } from "@/components/shared/wrapper";

const REPO_URL = "https://github.com/rafalski-dev/dj-platform";

// A thin bar above every page of the demo: the data is fake and resets, no emails go out, and here's the code.
// Fixed, its height is --demo-bar (globals.css) – the headers and sticky elements move down by it
export async function DemoBanner() {
  const t = await getTranslations("DemoBanner");

  return (
    <div
      role="note"
      aria-label={t("label")}
      className="bg-primary text-primary-foreground fixed inset-x-0 top-0 z-50 h-(--demo-bar) text-xs print:hidden"
    >
      <Wrapper className="flex items-center justify-center gap-2">
        <p className="truncate">
          <span className="font-semibold">{t("label")}</span>
          <span className="hidden sm:inline"> · {t("description")}</span>
        </p>
        <span aria-hidden="true">·</span>
        <a
          href={REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 font-semibold underline underline-offset-2"
        >
          {t("github")}
          <span className="sr-only"> {t("newTab")}</span>
        </a>
      </Wrapper>
    </div>
  );
}
