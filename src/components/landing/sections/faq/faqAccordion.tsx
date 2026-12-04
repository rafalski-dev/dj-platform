import { getTranslations } from "next-intl/server";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/shadcn/accordion";

export async function FAQAccordion({ faqData }: { faqData: string[] }) {
  const t = await getTranslations("LandingPage.FAQ");

  return (
    <Accordion className="border-border border-t border-b md:max-w-150 lg:max-w-225">
      {faqData.map((questionKey) => {
        return (
          <AccordionItem key={questionKey} className="border-border px-1">
            <AccordionTrigger className="cursor-pointer py-5 text-[22px] lg:text-2xl">
              {t(`items.${questionKey}.question`)}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-[16px]/6 font-light">
              {t(`items.${questionKey}.answer`)}
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
