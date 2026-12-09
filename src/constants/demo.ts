// Feature flag of the demo version (Vercel). NEXT_PUBLIC_, because the login page (client) needs it too
export const IS_DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

// Shared demo accounts, created by prisma/seed/seed-demo-users.ts – the password is DEMO_ACCOUNTS_PASSWORD in .env.
// The client is a seeded client with an upcoming event, so the client panel isn't empty
export const DEMO_ACCOUNTS = {
  admin: { name: "DJ Maven", email: "admin@example.com" },
  client: { name: "Natalia Baran", email: "natalia.baran@example.com" },
} as const;

export type DemoRole = keyof typeof DEMO_ACCOUNTS;
