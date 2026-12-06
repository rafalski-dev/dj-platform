// What the contract still needs. One place for the client panel (the alert) and later for the
// admin and the "generate contract" check. Only fields the contract template really uses –
// the package/price come in later together with pricing.
import type { EventType, WeddingKind } from "../../generated";

type ContractFieldsSource = {
  guestCount: number | null;
  startsAt: Date | null;
  endsAt: Date | null;
  address: string | null;
  type: EventType;
  wedding: {
    weddingKind: WeddingKind | null;
    ceremonyStartsAt: Date | null;
    ceremonyAtVenue: boolean;
    ceremonyPlace: string | null;
    ceremonyAddress: string | null;
  } | null;
  client: { streetAndNumber: string | null; postcode: string | null; city: string | null };
};

export type MissingField = "guests" | "hours" | "venueAddress" | "ceremony" | "homeAddress";

// The overview shows one task card per group – each group is filled in on its own page
export const EVENT_FIELDS: MissingField[] = ["guests", "hours", "venueAddress", "ceremony"];
export const ADDRESS_FIELDS: MissingField[] = ["homeAddress"];

export function getMissingFields(event: ContractFieldsSource): MissingField[] {
  const missing: MissingField[] = [];
  const { client } = event;

  // an event from an inquiry has no guest count yet – the contract needs it
  if (!event.guestCount) missing.push("guests");
  if (!event.startsAt || !event.endsAt) missing.push("hours");
  if (!event.address?.trim()) missing.push("venueAddress");
  if (event.type === "Wedding" && !isCeremonyDone(event.wedding)) missing.push("ceremony");
  if (!client.streetAndNumber?.trim() || !client.postcode?.trim() || !client.city?.trim())
    missing.push("homeAddress");

  return missing;
}

// A wedding needs its ceremony kind; with a ceremony also its time and place (or "at the venue")
function isCeremonyDone(wedding: ContractFieldsSource["wedding"]) {
  if (!wedding?.weddingKind) return false;
  if (wedding.weddingKind === "None") return true;
  if (!wedding.ceremonyStartsAt) return false;

  return (
    wedding.ceremonyAtVenue ||
    (!!wedding.ceremonyPlace?.trim() && !!wedding.ceremonyAddress?.trim())
  );
}
