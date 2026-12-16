import { db } from "@/lib/db";
import { seedDemoData } from ".";

// npm run seed – the same data the nightly demo reset puts back
seedDemoData()
  .then(async () => {
    console.log("Demo data seeded");
    await db.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await db.$disconnect();
    process.exit(1);
  });
