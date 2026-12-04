import { CreateClientType } from "@/validation/clients";
import { CreateEventSchema } from "@/validation/events";
import { dateFormatter } from "./utils";
import type { Prisma } from "../../generated";

export function clientDataFormatter(formData: CreateClientType) {
  const {
    clientType,
    personalDetails: { firstName, lastName },
    contactDetails: { email, phone },
    addressDetails: { streetAndNumber, postcode, city, region, country },
  } = formData;

  if (formData.clientType === "Individual") {
    return {
      clientType,
      name: `${firstName} ${lastName}`,
      firstName,
      lastName,
      gender: formData.personalDetails.gender,
      email,
      phone: phone || null,
      streetAndNumber: streetAndNumber || null,
      postcode: postcode || null,
      city: city || null,
      region: region || null,
      country: country || null,
      businessName: null,
      taxId: null,
    };
  }

  return {
    clientType,
    businessName: formData.businessDetails.businessName,
    name: formData.businessDetails.businessName,
    taxId: formData.businessDetails.taxId,
    firstName,
    lastName,
    email,
    phone: phone || null,
    streetAndNumber: streetAndNumber || null,
    postcode: postcode || null,
    city: city || null,
    region: region || null,
    country: country || null,
    gender: null,
  };
}

export function eventDataFormatter(formData: CreateEventSchema) {
  const { eventDate, eventStartTime, eventEndTime } = dateFormatter(
    formData.dateAndPlace.eventDate,
    formData.dateAndPlace.eventStartTime,
    formData.dateAndPlace.eventEndTime,
  );

  const {
    weddingKind,
    ceremonyDate,
    ceremonyStartTime,
    ceremonyPlace,
    ceremonyAddress,
    ceremonyAtVenue,
  } = formData.dateAndPlace;
  const hasCeremony = weddingKind !== "None";
  // at the venue – the place and address come from the event, so they aren't stored twice
  const atVenue = hasCeremony && ceremonyAtVenue;
  const ceremonyStartsAt =
    hasCeremony && ceremonyDate
      ? dateFormatter(ceremonyDate, ceremonyStartTime).eventStartTime
      : null;

  if (formData.eventType.type === "Wedding")
    return {
      name: formData.basics.eventTitle,
      type: "Wedding" as const,
      altType: null,
      status: "Active" as const,
      date: eventDate,
      startsAt: eventStartTime,
      endsAt: eventEndTime,
      place: formData.dateAndPlace.eventPlace,
      address: formData.dateAndPlace.eventAddress,
      guestCount: Number(formData.basics.guestCount),
      message: formData.package.message || null,
      packageId: formData.package.packageId || null,
      clientId: formData.basics.client.value,

      wedding: {
        create: {
          bride: formData.basics.wedding.bride,
          groom: formData.basics.wedding.groom,
          brideWitness: formData.basics.wedding.brideWitness || null,
          groomWitness: formData.basics.wedding.groomWitness || null,
          brideMother: formData.basics.wedding.brideMother || null,
          brideFather: formData.basics.wedding.brideFather || null,
          groomMother: formData.basics.wedding.groomMother || null,
          groomFather: formData.basics.wedding.groomFather || null,
          weddingKind: weddingKind ?? "None",
          ceremonyStartsAt,
          ceremonyPlace: hasCeremony && !atVenue ? ceremonyPlace || null : null,
          ceremonyAddress: hasCeremony && !atVenue ? ceremonyAddress || null : null,
          ceremonyAtVenue: atVenue,
        },
      },

      playlist: {
        create: {},
      },
    };

  return {
    name: formData.basics.eventTitle,
    type: formData.eventType.type,
    altType: formData.eventType.type === "Other" ? formData.eventType.altType : null,
    status: "Active" as const,
    date: eventDate,
    startsAt: eventStartTime,
    endsAt: eventEndTime,
    place: formData.dateAndPlace.eventPlace,
    address: formData.dateAndPlace.eventAddress,
    guestCount: Number(formData.basics.guestCount),
    message: formData.package.message || null,
    packageId: formData.package.packageId || null,
    clientId: formData.basics.client.value,
    playlist: {
      create: {},
    },
  };
}

// Saves the event's add-ons (admin event form and the client's Add-ons page), inside a transaction.
// Add-ons that stay selected keep the price they were booked with,
// unselected ones are removed and new ones get today's price.
export async function syncEventAddons(
  tx: Prisma.TransactionClient,
  eventId: string,
  addonIds: string[],
) {
  await tx.eventAddons.deleteMany({ where: { eventId, addonId: { notIn: addonIds } } });
  const booked = await tx.eventAddons.findMany({
    where: { eventId },
    select: { addonId: true },
  });
  const newAddons = await tx.addon.findMany({
    where: { id: { in: addonIds, notIn: booked.map((row) => row.addonId) } },
    select: { id: true, price: true },
  });
  await tx.eventAddons.createMany({
    data: newAddons.map((addon) => ({ eventId, addonId: addon.id, price: addon.price })),
  });
}
