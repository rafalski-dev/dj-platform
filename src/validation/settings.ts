import { passwordRegex } from "@/constants/auth";
import type { useTranslations } from "next-intl";
import z from "zod";

type SettingsTranslator = ReturnType<typeof useTranslations<"Admin.Settings">>;

export function accountDetailsSchema(t: SettingsTranslator) {
  return z.object({
    fullName: z
      .string()
      .trim()
      .min(1, { error: t("fields.fullName.required") })
      .max(100, { error: t("fields.fullName.tooLong") }),
  });
}

export type AccountDetailsType = z.infer<ReturnType<typeof accountDetailsSchema>>;

export function changeEmailSchema(t: SettingsTranslator, currentEmail: string) {
  return z.object({
    newEmail: z
      .string()
      .trim()
      .toLowerCase()
      .min(1, { error: t("fields.email.required") })
      .email({ error: t("fields.email.validation") })
      .refine((val) => val !== currentEmail.toLowerCase(), {
        error: t("fields.email.sameAsCurrent"),
      }),
  });
}

export type ChangeEmailType = z.infer<ReturnType<typeof changeEmailSchema>>;

export function changePasswordSchema(t: SettingsTranslator) {
  return z
    .object({
      currentPassword: z.string().min(1, { error: t("fields.currentPassword.required") }),

      newPassword: z.string().regex(passwordRegex, { error: t("fields.newPassword.validation") }),
      confirmPassword: z.string(),
    })
    .refine((val) => val.newPassword === val.confirmPassword, {
      error: t("fields.confirmPassword.mismatch"),
      path: ["confirmPassword"],
    })
    .refine((val) => val.newPassword !== val.currentPassword, {
      error: t("fields.newPassword.sameAsCurrent"),
      path: ["newPassword"],
    });
}

export type ChangePasswordType = z.infer<ReturnType<typeof changePasswordSchema>>;

export function businessDetailsSchema(t: SettingsTranslator) {
  return z.object({
    businessName: z.string().trim(),
    // optional – the logo shows the business name when it's empty
    logoText: z
      .string()
      .trim()
      .max(30, { error: t("fields.logoText.tooLong") }),
    firstName: z
      .string()
      .trim()
      .min(1, { error: t("fields.firstName.required") }),
    lastName: z
      .string()
      .trim()
      .min(1, { error: t("fields.lastName.required") }),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .min(1, { error: t("fields.email.required") })
      .email({ error: t("fields.email.validation") }),
    phone: z
      .string()
      .trim()
      .refine((val) => val === "" || /^(?:\+48)?(?:[\s-]?\d){9}$/.test(val), {
        error: t("fields.phone.validation"),
      }),
    streetAndNumber: z
      .string()
      .trim()
      .min(1, { error: t("fields.streetAndNumber.required") }),
    postcode: z
      .string()
      .trim()
      .min(1, { error: t("fields.postcode.required") })
      .regex(/^[0-9]{2}-[0-9]{3}$/, { error: t("fields.postcode.validation") }),
    city: z
      .string()
      .trim()
      .min(1, { error: t("fields.city.required") }),
    region: z.string().trim(),
    country: z.string().trim(),
    // optional – an empty link hides its icon in the landing footer
    instagramUrl: socialUrlSchema(t),
    facebookUrl: socialUrlSchema(t),
    youtubeUrl: socialUrlSchema(t),
  });
}

function socialUrlSchema(t: SettingsTranslator) {
  return z
    .string()
    .trim()
    .refine((val) => val === "" || /^https?:\/\/\S+\.\S+$/.test(val), {
      error: t("fields.socialUrl.validation"),
    });
}

export type BusinessDetailsType = z.infer<ReturnType<typeof businessDetailsSchema>>;

export function contractDetailsSchema(t: SettingsTranslator) {
  return z.object({
    // whole PLN as typed in the input – the action turns it into a number
    overtimeRate: z
      .string()
      .trim()
      .min(1, { error: t("fields.overtimeRate.required") })
      .regex(/^[1-9]\d{0,5}$/, { error: t("fields.overtimeRate.validation") }),
  });
}

export type ContractDetailsType = z.infer<ReturnType<typeof contractDetailsSchema>>;

export function addonSchema(t: SettingsTranslator) {
  return z
    .object({
      namePl: z
        .string()
        .trim()
        .min(1, { error: t("fields.addonName.required") })
        .max(100, { error: t("fields.addonName.tooLong") }),
      // optional – the Polish name is shown on the English site when it's empty
      nameEn: z
        .string()
        .trim()
        .max(100, { error: t("fields.addonName.tooLong") }),
      // whole PLN as typed in the input – the action turns it into a number
      price: z.string().trim(),
      // a free add-on is saved with price 0, so the price input can stay empty
      isFree: z.boolean(),
      descriptionPl: z
        .string()
        .trim()
        .max(300, { error: t("fields.addonDescription.tooLong") }),
      descriptionEn: z
        .string()
        .trim()
        .max(300, { error: t("fields.addonDescription.tooLong") }),
    })
    .refine((val) => val.isFree || val.price !== "", {
      error: t("fields.addonPrice.required"),
      path: ["price"],
    })
    .refine((val) => val.isFree || val.price === "" || /^[1-9]\d{0,5}$/.test(val.price), {
      error: t("fields.addonPrice.validation"),
      path: ["price"],
    });
}

export type AddonDetailsType = z.infer<ReturnType<typeof addonSchema>>;

export function packageSchema(t: SettingsTranslator) {
  return z.object({
    namePl: z
      .string()
      .trim()
      .min(1, { error: t("fields.packageName.required") })
      .max(100, { error: t("fields.packageName.tooLong") }),
    // optional – the Polish texts are shown on the English site when these are empty
    nameEn: z
      .string()
      .trim()
      .max(100, { error: t("fields.packageName.tooLong") }),
    descriptionPl: z
      .string()
      .trim()
      .max(300, { error: t("fields.packageDescription.tooLong") }),
    descriptionEn: z
      .string()
      .trim()
      .max(300, { error: t("fields.packageDescription.tooLong") }),
    // one item per line – the action splits them into a list
    featuresPl: z.string().max(2000, { error: t("fields.packageFeatures.tooLong") }),
    featuresEn: z.string().max(2000, { error: t("fields.packageFeatures.tooLong") }),
    isFeatured: z.boolean(),
  });
}

export type PackageDetailsType = z.infer<ReturnType<typeof packageSchema>>;
