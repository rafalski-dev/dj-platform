import { db } from "@/lib/db";
import { DEMO_ACCOUNTS } from "@/constants/demo";
import { hashPassword } from "better-auth/crypto";
import { Role } from "../../generated";

// Run last – the client account is linked with the client from seed-clients.ts
async function seedDemoUsers() {
  // only the local database, or any database when it is the demo (NEXT_PUBLIC_DEMO_MODE)
  if (
    !process.env.DATABASE_URL?.includes("localhost") &&
    process.env.NEXT_PUBLIC_DEMO_MODE !== "true"
  ) {
    throw new Error("Seeds run only on localhost or in the demo");
  }
  if (!process.env.DEMO_ACCOUNTS_PASSWORD) {
    throw new Error("DEMO_ACCOUNTS_PASSWORD is missing in .env");
  }

  const password = await hashPassword(process.env.DEMO_ACCOUNTS_PASSWORD);

  // sessions, accounts, business details and contract settings go with them (onDelete: Cascade)
  await db.user.deleteMany({ where: { isDemo: true } });

  const admin = await db.user.create({
    data: {
      ...DEMO_ACCOUNTS.admin,
      emailVerified: true,
      role: Role.Admin,
      isDemo: true,
      businessDetails: {
        create: {
          businessName: "DJ Maven",
          logoText: "Maven",
          firstName: "Maks",
          lastName: "Wiśniewski",
          // the landing, SEO and emails show these (getSiteConfig()) – the demo brand, not a real DJ
          phone: "500 100 200",
          email: "contact@djmaven.com",
          streetAndNumber: "ul. Muzyczna 7",
          postcode: "20-001",
          city: "Lublin",
          region: "lubelskie",
          country: "Polska",
          instagramUrl: "https://www.instagram.com/",
          facebookUrl: "https://www.facebook.com/",
          youtubeUrl: "https://www.youtube.com/",
        },
      },
      contractSettings: { create: { overtimeRate: 400 } },
    },
  });

  const client = await db.user.create({
    data: { ...DEMO_ACCOUNTS.client, emailVerified: true, isDemo: true },
  });

  // Better Auth keeps the email + password login in the account table ("credential")
  await db.account.createMany({
    data: [admin, client].map((user) => ({
      id: user.id,
      accountId: user.id,
      providerId: "credential",
      userId: user.id,
      password,
    })),
  });

  const { count } = await db.client.updateMany({
    where: { email: DEMO_ACCOUNTS.client.email },
    data: { userId: client.id },
  });

  if (count === 0) {
    throw new Error(`No client with ${DEMO_ACCOUNTS.client.email} – run seed-clients.ts first`);
  }

  console.log(`Created demo users: ${admin.email}, ${client.email}`);
}

seedDemoUsers()
  .then(async () => {
    await db.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await db.$disconnect();
    process.exit(1);
  });
