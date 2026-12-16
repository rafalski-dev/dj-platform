import { ContactDataItemType } from "@/types/contact";
import type { EventType } from "../../generated";

// The hero date check scrolls here – to the form itself, not the top of the contact section
export const CONTACT_FORM_ID = "contact-form";

// The DJ's email and phone from getSiteConfig() – an empty one isn't listed
export function getContactDetails({
  email,
  phone,
}: {
  email: string;
  phone: string;
}): ContactDataItemType[] {
  const items: ContactDataItemType[] = [
    { nameKey: "email", content: email, href: `mailto:${email}` },
    { nameKey: "phone", content: phone, href: `tel:${phone}` },
  ];
  return items.filter((item) => item.content);
}

// value = Prisma EventType, so an accepted inquiry maps straight onto an Event
export const eventTypeKeys = [
  { labelKey: "wedding", value: "Wedding" },
  { labelKey: "prom", value: "Prom" },
  { labelKey: "anniversary", value: "Anniversary" },
  { labelKey: "eighteenthBirthday", value: "Birthday_18" },
  { labelKey: "conference", value: "Conference" },
  { labelKey: "corporateEvent", value: "Corporate_Event" },
  { labelKey: "festival", value: "Festival" },
  { labelKey: "other", value: "Other" },
] as const satisfies { labelKey: string; value: EventType }[];
