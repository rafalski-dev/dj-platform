"use server";

import { EmailTemplate } from "@/templates/emails/emailTemplate";
import { resend, sendEmail } from "@/lib/resend";
import { eventTypeKeys } from "@/constants/contact";
import { isDateAvailable } from "@/data/events";
import { getSiteConfig } from "@/data/site";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { db } from "@/lib/db";
import { rateLimit } from "@/lib/rateLimit";
import { dateFormatter } from "@/lib/utils";
import { CheckDateResult, ContactFormResult } from "@/types/contact";
import { NewsletterResult } from "@/types/newsletter";
import {
  ContactSchema,
  createContactSchema,
  createEventDateSchema,
  createNewsletterSchema,
} from "@/validation/landing";
import { TZDate } from "@date-fns/tz";
import { format } from "date-fns";
import { getLocale, getTranslations } from "next-intl/server";
import { appConfig } from "@/config/app";
import z from "zod";

export async function checkDateAction(date: Date): Promise<CheckDateResult> {
  const t = await getTranslations("LandingPage.Contact.contactForm");

  const limit = await rateLimit("checkDate");
  if (!limit.allowed)
    return {
      success: false,
      status: "rateLimited",
      message: t("serverMessage.tooManyRequests", {
        minutes: limit.retryAfterMinutes,
        phone: (await getSiteConfig()).phone,
      }),
    };

  const result = createEventDateSchema(t).safeParse(date);

  if (!result.success)
    return { success: false, status: "invalid", message: result.error.issues[0]?.message };

  try {
    const isFree = await isDateAvailable(result.data);
    return isFree ? { success: true, status: "free" } : { success: false, status: "busy" };
  } catch (err) {
    console.error(err);
    return { success: false, status: "error", message: t("serverMessage.serverError") };
  }
}

export async function sendContactFormAction(formData: ContactSchema): Promise<ContactFormResult> {
  const t = await getTranslations("LandingPage.Contact.contactForm");

  // Before validation and honeypot – every call counts, bots included
  const limit = await rateLimit("inquiry");
  if (!limit.allowed)
    return {
      success: false,
      status: "rateLimited",
      message: t("serverMessage.tooManyRequests", {
        minutes: limit.retryAfterMinutes,
        phone: (await getSiteConfig()).phone,
      }),
    };

  const schema = createContactSchema(t);
  const result = schema.safeParse(formData);

  if (!result.success) {
    return {
      success: false,
      status: "invalid",
      message: t("serverMessage.validationError"),
      errors: z.flattenError(result.error).fieldErrors,
    };
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { terms, website, ...validatedFormData } = result.data;

  // Honeypot filled → bot. Pretend success, save nothing.
  if (website) return { success: true, status: "success", message: t("serverMessage.success") };

  let inquiryId: string;

  try {
    // The date could have been taken between step 1 and sending the form
    const isFree = await isDateAvailable(validatedFormData.eventDate);
    if (!isFree) return { success: false, status: "busy", message: t("busy.description") };

    ({ id: inquiryId } = await db.inquiry.create({
      data: {
        firstName: validatedFormData.firstName,
        lastName: validatedFormData.lastName,
        email: validatedFormData.email,
        phone: validatedFormData.phone,
        date: dateFormatter(validatedFormData.eventDate).eventDate,
        type: validatedFormData.eventType,
        place: validatedFormData.place,
        address: validatedFormData.address,
        message: validatedFormData.message || null,
        termsAcceptedAt: new Date(),
        locale: await getLocale(),
      },
      select: { id: true },
    }));
  } catch (err) {
    console.error(err);
    return { success: false, status: "error", message: t("serverMessage.serverError") };
  }

  // The inquiry is already saved – a failed notification email must not fail the form
  try {
    const labelKey = eventTypeKeys.find(
      ({ value }) => value === validatedFormData.eventType,
    )?.labelKey;

    // The DJ opens it in the admin panel (in the default language) – accept / reject are there
    const inquiryPath = getPathname({
      href: { pathname: "/admin/inquiries/[inquiryId]", params: { inquiryId } },
      locale: routing.defaultLocale,
    });

    // Sent from the landing page and from the client panel – so the email doesn't say where it came from.
    // To the DJ's email from Settings → Business details
    const siteConfig = await getSiteConfig();
    const { error } = await sendEmail({
      from: `${siteConfig.name} <contact@rafalski.dev>`,
      to: [siteConfig.email],
      replyTo: validatedFormData.email,
      subject: `New booking enquiry – ${validatedFormData.firstName} ${validatedFormData.lastName}`,
      react: EmailTemplate({
        ...validatedFormData,
        fullName: `${validatedFormData.firstName} ${validatedFormData.lastName}`,
        // Server may run in UTC – format in Warsaw time so the day doesn't shift
        eventDate: format(new TZDate(validatedFormData.eventDate, "Europe/Warsaw"), "dd.MM.yyyy"),
        eventType: labelKey ? t(`formInputs.eventType.options.${labelKey}`) : "—",
        inquiryUrl: `${process.env.BETTER_AUTH_URL}${inquiryPath}`,
      }),
    });

    if (error) console.error("Inquiry notification email failed", error);
  } catch (err) {
    console.error("Inquiry notification email failed", err);
  }

  // the demo sends no emails – nobody will "contact you shortly", so say where the inquiry went
  const messageKey = appConfig.features.sendEmails ? "success" : "successDemo";
  return { success: true, status: "success", message: t(`serverMessage.${messageKey}`) };
}

export async function subscribeNewsletterAction(email: string): Promise<NewsletterResult> {
  const t = await getTranslations("LandingPage.Newsletter");

  // Before validation – every call counts, bots included (same as the contact form)
  const limit = await rateLimit("newsletter");
  if (!limit.allowed)
    return {
      success: false,
      status: "rateLimited",
      message: t("tooManyRequests", { minutes: limit.retryAfterMinutes }),
    };

  const result = createNewsletterSchema(t).safeParse({ email });

  if (!result.success)
    return { success: false, status: "invalid", message: result.error.issues[0]?.message };

  try {
    const { error } = await resend.contacts.create({
      email: result.data.email,
      unsubscribed: false,
    });

    if (error) {
      console.error("Newsletter subscribe failed", error);
      return { success: false, status: "error", message: t("fetchingError") };
    }

    return { success: true, status: "success" };
  } catch (err) {
    console.error("Newsletter subscribe failed", err);
    return { success: false, status: "error", message: t("serverError") };
  }
}
