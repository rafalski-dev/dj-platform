// What differs between deployments (demo, staging, production) – one place instead of flags spread over the code.
// NEXT_PUBLIC_, because client components read it too; the value is baked in at build time (change → redeploy).
const isDemo = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

// The language of "/" (without a prefix) – English for the portfolio demo, Polish for a Polish DJ.
// The other one lives under its prefix (/pl or /en)
const defaultLocale: "en" | "pl" = process.env.NEXT_PUBLIC_DEFAULT_LOCALE === "pl" ? "pl" : "en";

export const appConfig = {
  isDemo,
  defaultLocale,
  features: {
    // one-click sign-in as the shared demo admin or client
    demoLogin: isDemo,
    // the demo sends no emails – anyone could type someone else's address into a form
    sendEmails: !isDemo,
    // a new account must confirm its email before signing in and before it's linked with a client;
    // the demo has no emails, so there it's off
    emailVerification: !isDemo,
    // search engines list the site – not the demo (a made-up DJ with fake data)
    indexing: !isDemo,
  },
} as const;
