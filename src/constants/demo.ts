export const DEMO_ACCOUNTS = {
  admin: { name: "DJ Maven", email: "admin@example.com" },
  client: { name: "Natalia Baran", email: "natalia.baran@example.com" },
} as const;

export type DemoRole = keyof typeof DEMO_ACCOUNTS;
