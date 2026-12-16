import type { Prisma } from "../../generated";

export const DEMO_ACCOUNTS = {
  admin: { name: "DJ Maven", email: "admin@example.com" },
  client: { name: "Natalia Baran", email: "natalia.baran@example.com" },
} as const;

export type DemoRole = keyof typeof DEMO_ACCOUNTS;

// The client record of the shared demo client account (Natalia) – a Prisma filter for "is this hers?".
// Every visitor signs in to it, so the demo admin can't delete it (or its events and contracts)
export const DEMO_CLIENT_WHERE = { user: { isDemo: true } } satisfies Prisma.ClientWhereInput;
