import { SectionHeader } from "@/components/admin/shared/section/sectionHeader";
import { AddonsForm } from "@/components/client/sections/addons/addonsForm";
import { ADDONS_LOCKED_CONTRACT_STATUSES } from "@/constants/dashboard";
import { getEventAddonsToEdit, getSelectedEventOption } from "@/data/dashboard";
import { redirect } from "@/i18n/navigation";
import { getLocale, getTranslations } from "next-intl/server";

// The add-ons of the Signature event picked in the nav selector
export default async function AddonsEdit() {
  const [t, locale, selected] = await Promise.all([
    getTranslations("Dashboard.AddonsEdit"),
    getLocale(),
    getSelectedEventOption(),
  ]);

  const data = selected?.kind === "event" ? await getEventAddonsToEdit(selected.id) : null;
  // not a Signature event (or no event selected) – the page doesn't apply
  if (!data) return redirect({ href: "/dashboard", locale });

  const { event, addons } = data;
  const status = event.contract?.status;
  const isLocked = ADDONS_LOCKED_CONTRACT_STATUSES.some((locked) => locked === status);

  // a booked add-on shows the price it was booked with, the rest today's price
  const addonsList = addons.map((addon) => ({
    ...addon,
    price: event.eventAddons.find((row) => row.addonId === addon.id)?.price ?? addon.price,
  }));

  return (
    <>
      <SectionHeader title={t("title")} />
      <AddonsForm
        eventId={event.id}
        addonsList={addonsList}
        isLocked={isLocked}
        defaultValues={{ addons: event.eventAddons.map((row) => row.addonId) }}
      />
    </>
  );
}
