"use server";

import { adminCheck, getSession } from "@/lib/auth-helpers";
import { db } from "@/lib/db";
import { formatZodErrors } from "@/lib/utils";
import {
  addonSchema,
  AddonDetailsType,
  accountDetailsSchema,
  AccountDetailsType,
  businessDetailsSchema,
  BusinessDetailsType,
  contractDetailsSchema,
  ContractDetailsType,
} from "@/validation/settings";
import { getTranslations } from "next-intl/server";
import { revalidatePath } from "next/cache";

export async function accountDetailsAction(formData: AccountDetailsType) {
  const session = await getSession();
  if (!session)
    return {
      success: false,
      status: "invalidAuth",
      message: "You have no permission to change these details",
    };

  const t = await getTranslations("Admin.Settings");
  const schema = accountDetailsSchema(t);
  const result = schema.safeParse(formData);

  if (!result.success) {
    return {
      success: false,
      status: "invalid",
      message: "Check your details and try again.",
      errors: formatZodErrors(result.error),
    };
  }

  try {
    await db.user.update({
      data: { name: result.data.fullName },
      where: { id: session.user.id },
    });
    revalidatePath("/[locale]/admin", "layout");

    return { success: true, status: "success", message: "Account details saved" };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      status: "error",
      message: "Something went wrong. Please try again.",
    };
  }
}

export async function businessDetailsAction(formData: BusinessDetailsType) {
  const session = await adminCheck();
  const t = await getTranslations("Admin.Settings");

  const schema = businessDetailsSchema(t);
  const result = schema.safeParse(formData);

  if (!result.success) {
    return {
      success: false,
      status: "invalid",
      message: "Check your details and try again.",
      errors: formatZodErrors(result.error),
    };
  }

  const data = {
    ...result.data,
    businessName: result.data.businessName || null,
    phone: result.data.phone || null,
    region: result.data.region || null,
    country: result.data.country || null,
  };

  try {
    await db.businessDetails.upsert({
      where: { userId: session.user.id },
      create: { ...data, userId: session.user.id },
      update: data,
    });
    revalidatePath("/[locale]/admin/settings/business-details", "page");

    return { success: true, status: "success", message: "Business details saved" };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      status: "error",
      message: "Something went wrong. Please try again.",
    };
  }
}

export async function contractDetailsAction(formData: ContractDetailsType) {
  const session = await adminCheck();
  const t = await getTranslations("Admin.Settings");

  const schema = contractDetailsSchema(t);
  const result = schema.safeParse(formData);

  if (!result.success) {
    return {
      success: false,
      status: "invalid",
      message: "Check your details and try again.",
      errors: formatZodErrors(result.error),
    };
  }

  const data = { overtimeRate: Number(result.data.overtimeRate) };

  try {
    await db.contractSettings.upsert({
      where: { userId: session.user.id },
      create: { ...data, userId: session.user.id },
      update: data,
    });
    revalidatePath("/[locale]/admin/settings/contract-details", "page");

    return { success: true, status: "success", message: "Contract details saved" };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      status: "error",
      message: "Something went wrong. Please try again.",
    };
  }
}

// The form's strings → the database row: whole PLN as a number, empty texts as null
function toAddonData(data: AddonDetailsType) {
  return {
    namePl: data.namePl,
    nameEn: data.nameEn || null,
    price: data.isFree ? 0 : Number(data.price),
    descriptionPl: data.descriptionPl || null,
    descriptionEn: data.descriptionEn || null,
  };
}

export async function createAddonAction(formData: AddonDetailsType) {
  await adminCheck();
  const t = await getTranslations("Admin.Settings");

  const schema = addonSchema(t);
  const result = schema.safeParse(formData);

  if (!result.success) {
    return {
      success: false,
      status: "invalid",
      message: "Check the add-on details and try again.",
      errors: formatZodErrors(result.error),
    };
  }

  try {
    await db.addon.create({ data: toAddonData(result.data) });
    revalidatePath("/[locale]/admin/settings/addons", "page");

    return { success: true, status: "success", message: "Add-on added" };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      status: "error",
      message: "Something went wrong. Please try again.",
    };
  }
}

// Name and description are read from this row, so a change shows in every event.
// The price isn't – each event keeps the price it was booked with (EventAddons.price).
export async function updateAddonAction(addonId: string, formData: AddonDetailsType) {
  await adminCheck();
  const t = await getTranslations("Admin.Settings");

  const schema = addonSchema(t);
  const result = schema.safeParse(formData);

  if (!result.success) {
    return {
      success: false,
      status: "invalid",
      message: "Check the add-on details and try again.",
      errors: formatZodErrors(result.error),
    };
  }

  try {
    const { count } = await db.addon.updateMany({
      where: { id: addonId },
      data: toAddonData(result.data),
    });
    if (count === 0)
      return { success: false, status: "notFound", message: "This add-on no longer exists." };

    revalidatePath("/[locale]/admin/settings/addons", "page");

    return { success: true, status: "success", message: "Add-on saved" };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      status: "error",
      message: "Something went wrong. Please try again.",
    };
  }
}

export async function deleteAddonAction(addonId: string) {
  await adminCheck();

  try {
    // events keep their add-ons (onDelete: Restrict), so a used add-on can't be deleted
    const usedIn = await db.eventAddons.count({ where: { addonId } });
    if (usedIn > 0)
      return {
        success: false,
        status: "inUse",
        message: `This add-on is booked in ${usedIn} ${usedIn === 1 ? "event" : "events"}, so it can't be deleted.`,
      };

    const { count } = await db.addon.deleteMany({ where: { id: addonId } });
    if (count === 0)
      return { success: false, status: "notFound", message: "This add-on no longer exists." };

    revalidatePath("/[locale]/admin/settings/addons", "page");

    return { success: true, status: "success", message: "Add-on deleted" };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      status: "error",
      message: "Something went wrong. Please try again.",
    };
  }
}
