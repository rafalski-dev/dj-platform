import type { useTranslations } from "next-intl";
import z from "zod";
import { WeddingKind } from "../../generated";

type AccountTranslator = ReturnType<typeof useTranslations<"Dashboard.Account">>;

// Same rules as the admin business details – the address goes on the contract
export function myDetailsSchema(t: AccountTranslator) {
  return z.object({
    firstName: z
      .string()
      .trim()
      .min(1, { error: t("details.fields.firstName.required") }),
    lastName: z
      .string()
      .trim()
      .min(1, { error: t("details.fields.lastName.required") }),
    phone: z
      .string()
      .trim()
      .refine((val) => val === "" || /^(?:\+48)?(?:[\s-]?\d){9}$/.test(val), {
        error: t("details.fields.phone.validation"),
      }),
    streetAndNumber: z
      .string()
      .trim()
      .min(1, { error: t("details.fields.streetAndNumber.required") }),
    postcode: z
      .string()
      .trim()
      .min(1, { error: t("details.fields.postcode.required") })
      .regex(/^[0-9]{2}-[0-9]{3}$/, { error: t("details.fields.postcode.validation") }),
    city: z
      .string()
      .trim()
      .min(1, { error: t("details.fields.city.required") }),
    region: z.string().trim(),
    country: z.string().trim(),
  });
}

export type MyDetailsType = z.infer<ReturnType<typeof myDetailsSchema>>;

type EventDetailsTranslator = ReturnType<typeof useTranslations<"Dashboard.EventEdit">>;

// Guests, time and place the contract needs – the dates and the venue name stay with the DJ.
// A wedding also picks its ceremony kind – with a ceremony its time and place are required
// (the client can change them any time)
export function eventDetailsSchema(t: EventDetailsTranslator) {
  return z
    .object({
      // a string from the input, like in the admin form – the action stores it as a number
      guestCount: z
        .string()
        .trim()
        .min(1, { error: t("fields.guestCount.required") })
        .regex(/^[1-9]\d{0,4}$/, { error: t("fields.guestCount.validation") }),
      startTime: z.string().min(1, { error: t("fields.startTime.required") }),
      endTime: z.string().min(1, { error: t("fields.endTime.required") }),
      address: z
        .string()
        .trim()
        .min(1, { error: t("fields.address.required") }),
      // only a wedding sends it – "" until the client picks one
      weddingKind: z.union([z.enum(WeddingKind), z.literal("")]).optional(),
      ceremony: z
        .object({
          startTime: z.string(),
          // at the party venue – the place and address are the venue's, so they aren't asked for
          atVenue: z.boolean(),
          place: z.string().trim(),
          address: z.string().trim(),
        })
        .optional(),
    })
    .superRefine((data, ctx) => {
      // not a wedding – no ceremony to check
      if (data.weddingKind === undefined) return;

      if (!data.weddingKind) {
        ctx.addIssue({
          code: "custom",
          path: ["weddingKind"],
          message: t("fields.weddingKind.required"),
        });
        return;
      }
      if (data.weddingKind === "None") return;

      // the ceremony fields are shown only now, so only now they're required
      const { ceremony } = data;
      if (!ceremony?.startTime)
        ctx.addIssue({
          code: "custom",
          path: ["ceremony", "startTime"],
          message: t("fields.ceremonyStartTime.required"),
        });
      if (ceremony?.atVenue) return;
      if (!ceremony?.place)
        ctx.addIssue({
          code: "custom",
          path: ["ceremony", "place"],
          message: t("fields.ceremonyPlace.required"),
        });
      if (!ceremony?.address)
        ctx.addIssue({
          code: "custom",
          path: ["ceremony", "address"],
          message: t("fields.ceremonyAddress.required"),
        });
    });
}

export type EventDetailsType = z.infer<ReturnType<typeof eventDetailsSchema>>;

type WeddingDetailsTranslator = ReturnType<typeof useTranslations<"Dashboard.WeddingEdit">>;

// Only the couple is required – witnesses are often chosen later, parents may not apply
export function weddingDetailsSchema(t: WeddingDetailsTranslator) {
  return z.object({
    bride: z
      .string()
      .trim()
      .min(1, { error: t("fields.bride.required") })
      .max(100, { error: t("fields.tooLong") }),
    groom: z
      .string()
      .trim()
      .min(1, { error: t("fields.groom.required") })
      .max(100, { error: t("fields.tooLong") }),
    brideWitness: z
      .string()
      .trim()
      .max(100, { error: t("fields.tooLong") }),
    groomWitness: z
      .string()
      .trim()
      .max(100, { error: t("fields.tooLong") }),
    brideMother: z
      .string()
      .trim()
      .max(100, { error: t("fields.tooLong") }),
    brideFather: z
      .string()
      .trim()
      .max(100, { error: t("fields.tooLong") }),
    groomMother: z
      .string()
      .trim()
      .max(100, { error: t("fields.tooLong") }),
    groomFather: z
      .string()
      .trim()
      .max(100, { error: t("fields.tooLong") }),
  });
}

export type WeddingDetailsType = z.infer<ReturnType<typeof weddingDetailsSchema>>;

// The ids of the add-ons the client checked – the action checks they exist
export const eventAddonsSchema = z.object({ addons: z.array(z.string()) });

export type EventAddonsType = z.infer<typeof eventAddonsSchema>;
