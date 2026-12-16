import { appConfig } from "@/config/app";
import { db } from "@/lib/db";
import { seedDemoData } from "../../../../../prisma/seed";

// Seeding a remote database takes a while (events go one by one) – more than Vercel's default limit
export const maxDuration = 300;

// Vercel Cron calls it every night (vercel.json) and puts the demo back the way it was:
// visitors' accounts, their inquiries and every change made in the panels are gone.
// vercel.json goes to every Vercel project built from this repo, DJ Nielo's too –
// so outside the demo it does nothing, whatever the request says.
export async function GET(request: Request) {
  if (!appConfig.isDemo) return Response.json({ error: "Not found" }, { status: 404 });

  // Vercel sends the project's CRON_SECRET env var as a Bearer token
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // accounts registered by visitors (their sessions go with them) and the inquiries they sent;
    // the demo accounts are recreated by the seed
    const users = await db.user.deleteMany({ where: { isDemo: false } });
    const inquiries = await db.inquiry.deleteMany();

    await seedDemoData();

    return Response.json({
      success: true,
      deletedUsers: users.count,
      deletedInquiries: inquiries.count,
    });
  } catch (error) {
    console.error("reset-demo:", error);
    return Response.json({ error: "Reset failed" }, { status: 500 });
  }
}
