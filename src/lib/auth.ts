import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware, getSessionFromCtx } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { db } from "./db";
import { sendEmail } from "./resend";
import { linkClientAccount } from "./linkClientAccount";
import { getSiteConfig } from "@/data/site";
import { appConfig } from "@/config/app";
import { ForeignUserTemplate } from "@/templates/emails/foreignUserTemplate";
import { ResetPasswordTemplate } from "@/templates/emails/resetPasswordTemplate";
import { VerifyEmailTemplate } from "@/templates/emails/verifyEmailTemplate";
import { PasswordChangedTemplate } from "@/templates/emails/passwordChangedTemplate";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { render } from "@react-email/render";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";

// Demo accounts are shared by everyone who opens the demo – one visitor can't lock the others out
// (new password or email, a linked Google account with the password unlinked, everyone signed out)
// or rename them. /delete-user is off anyway, listed in case it's turned on
const DEMO_LOCKED_PATHS = [
  "/change-password",
  "/change-email",
  "/update-user",
  "/link-social",
  "/unlink-account",
  "/revoke-session",
  "/revoke-sessions",
  "/revoke-other-sessions",
  "/delete-user",
];

function getLocaleFromRequest(request?: Request) {
  const referer = request?.headers.get("referer");

  if (!referer) {
    return routing.defaultLocale;
  }

  const segment = URL.parse(referer)?.pathname.split("/")[1];

  return hasLocale(routing.locales, segment) ? segment : routing.defaultLocale;
}

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  trustedOrigins: [
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "",
    process.env.VERCEL_BRANCH_URL ? `https://${process.env.VERCEL_BRANCH_URL}` : "",
  ].filter(Boolean),
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  database: prismaAdapter(db, {
    provider: "postgresql",
  }),

  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (!DEMO_LOCKED_PATHS.includes(ctx.path)) return;

      const session = await getSessionFromCtx<{ isDemo?: boolean }>(ctx);
      if (session?.user.isDemo) {
        throw new APIError("FORBIDDEN", {
          code: "DEMO_ACCOUNT_LOCKED",
          message: "Demo accounts are shared, so their account settings can't be changed",
        });
      }
    }),
  },

  // Link the account with the client record of the same, verified email:
  // create → Google sign-up (email already verified), update → email just verified
  databaseHooks: {
    user: {
      create: { after: async (user) => linkClientAccount(user) },
      update: { after: async (user) => linkClientAccount(user) },
    },
  },

  user: {
    changeEmail: {
      enabled: true,
      sendChangeEmailConfirmation: async ({ user, newEmail, url }, request) => {
        const locale = getLocaleFromRequest(request);
        const t = await getTranslations({ locale, namespace: "Emails.ConfirmEmailChange" });

        const siteConfig = await getSiteConfig();
        const email = VerifyEmailTemplate({
          site: siteConfig,
          locale,
          verifyUrl: url,
          messages: {
            preview: t("preview"),
            heading: t("heading"),
            greeting: t("greeting", { name: user.name }),
            intro: t("intro", { newEmail }),
            button: t("button"),
            expiry: t("expiry"),
            fallback: t("fallback"),
            ignore: t("ignore"),
          },
        });

        const { error } = await sendEmail({
          from: `${siteConfig.name} <contact@rafalski.dev>`,
          to: user.email,
          subject: t("subject"),
          react: email,
          text: await render(email, { plainText: true }),
        });

        if (error) {
          console.error("sendChangeEmailConfirmation:", error);
        }
      },
    },
    additionalFields: {
      role: {
        type: ["User", "Admin"],
        required: true,
        defaultValue: "User",
        input: false,
      },
      isDemo: {
        type: "boolean",
        required: false,
        defaultValue: false,
        input: false,
      },
    },
  },

  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
    // the demo sends no emails, so a new account there can sign in without the link
    requireEmailVerification: appConfig.features.emailVerification,
    revokeSessionsOnPasswordReset: true,
    onExistingUserSignUp: async ({ user }, request) => {
      const locale = getLocaleFromRequest(request);
      const t = await getTranslations({ locale, namespace: "Emails.ExistingAccount" });

      const siteConfig = await getSiteConfig();
      const email = ForeignUserTemplate({
        site: siteConfig,
        locale,
        preview: t("preview"),
        heading: t("heading"),
        paragraphs: [t("greeting", { name: user.name }), t("intro")],
        button: {
          label: t("button"),
          url: `${process.env.BETTER_AUTH_URL}${getPathname({ href: "/login", locale })}`,
        },
        link: {
          label: t("resetLink"),
          url: `${process.env.BETTER_AUTH_URL}${getPathname({ href: "/reset-password", locale })}`,
        },
        footnote: t("ignore"),
      });

      const { error } = await sendEmail({
        from: `${siteConfig.name} <contact@rafalski.dev>`,
        to: user.email,
        subject: t("subject"),
        react: email,
        text: await render(email, { plainText: true }),
      });

      if (error) {
        console.error("onExistingUserSignUp:", error);
      }
    },
    sendResetPassword: async ({ user, url }, request) => {
      const locale = getLocaleFromRequest(request);
      const t = await getTranslations({ locale, namespace: "Emails.ResetPassword" });

      const siteConfig = await getSiteConfig();
      const email = ResetPasswordTemplate({
        site: siteConfig,
        locale,
        resetUrl: url,
        messages: {
          preview: t("preview"),
          heading: t("heading"),
          greeting: t("greeting", { name: user.name }),
          intro: t("intro"),
          button: t("button"),
          expiry: t("expiry"),
          fallback: t("fallback"),
          ignore: t("ignore"),
        },
      });

      const { error } = await sendEmail({
        from: `${siteConfig.name} <contact@rafalski.dev>`,
        to: user.email,
        subject: t("subject"),
        react: email,
        text: await render(email, { plainText: true }),
      });

      if (error) {
        console.error("sendResetPassword:", error);
      }
    },
    onPasswordReset: async ({ user }, request) => {
      const locale = getLocaleFromRequest(request);
      const t = await getTranslations({ locale, namespace: "Emails.PasswordChanged" });

      const siteConfig = await getSiteConfig();
      const email = PasswordChangedTemplate({
        site: siteConfig,
        locale,
        loginUrl: `${process.env.BETTER_AUTH_URL}${getPathname({ href: "/login", locale })}`,
        messages: {
          preview: t("preview"),
          heading: t("heading"),
          greeting: t("greeting", { name: user.name }),
          intro: t("intro"),
          sessions: t("sessions"),
          button: t("button"),
          warning: t("warning"),
        },
      });

      const { error } = await sendEmail({
        from: `${siteConfig.name} <contact@rafalski.dev>`,
        to: user.email,
        subject: t("subject"),
        react: email,
        text: await render(email, { plainText: true }),
      });

      if (error) {
        console.error("onPasswordReset:", error);
      }
    },
  },
  emailVerification: {
    sendOnSignUp: true,
    sendOnSignIn: true,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url }, request) => {
      const locale = getLocaleFromRequest(request);
      // A verified user getting this email is changing their email address, not signing up.
      const namespace = user.emailVerified ? "Emails.VerifyNewEmail" : "Emails.VerifyEmail";
      const t = await getTranslations({ locale, namespace });

      const siteConfig = await getSiteConfig();
      const email = VerifyEmailTemplate({
        site: siteConfig,
        locale,
        verifyUrl: url,
        messages: {
          preview: t("preview"),
          heading: t("heading"),
          greeting: t("greeting", { name: user.name }),
          intro: t("intro"),
          button: t("button"),
          expiry: t("expiry"),
          fallback: t("fallback"),
          ignore: t("ignore"),
        },
      });

      const { error } = await sendEmail({
        from: `${siteConfig.name} <contact@rafalski.dev>`,
        to: user.email,
        subject: t("subject"),
        react: email,
        text: await render(email, { plainText: true }),
      });

      if (error) {
        console.error("sendVerificationEmail:", error);
      }
    },
  },

  // lets a server action set the session cookie (demo sign-in) – must be the last plugin
  plugins: [nextCookies()],
});
