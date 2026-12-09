"use server";

import { appConfig } from "@/config/app";
import { DEMO_ACCOUNTS, DemoRole } from "@/constants/demo";
import { auth } from "@/lib/auth";
import { DemoSignInResult } from "@/types/demo";
import { getTranslations } from "next-intl/server";
import { headers } from "next/headers";

// The password stays on the server – the button only says which account
export async function signInAsDemoAction(role: DemoRole): Promise<DemoSignInResult> {
  const t = await getTranslations("Auth.Login.demo");

  if (!appConfig.features.demoLogin || !process.env.DEMO_ACCOUNTS_PASSWORD) {
    return { success: false, status: "error", message: t("error") };
  }

  try {
    // nextCookies() in lib/auth.ts sets the session cookie
    await auth.api.signInEmail({
      body: { email: DEMO_ACCOUNTS[role].email, password: process.env.DEMO_ACCOUNTS_PASSWORD },
      headers: await headers(),
    });
    return { success: true, status: "success" };
  } catch (error) {
    console.error("signInAsDemoAction:", error);
    return { success: false, status: "error", message: t("error") };
  }
}
