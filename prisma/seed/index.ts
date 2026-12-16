import { seedAddons } from "./seed-addons";
import { seedClients } from "./seed-clients";
import { seedContracts } from "./seed-contracts";
import { seedDemoUsers } from "./seed-demo-users";
import { seedEvents } from "./seed-events";
import { seedPackages } from "./seed-packages";
import { seedSongs } from "./seed-songs";

// Fills the database with the demo data: `npm run seed` in the terminal, the nightly demo reset on Vercel.
// It wipes packages, add-ons, clients, events, playlists and contracts first – so it runs only where
// ALLOW_SEED=true was set on purpose: a local database or the demo, NEVER DJ Nielo's database.
export async function seedDemoData() {
  if (process.env.ALLOW_SEED !== "true") {
    throw new Error("Seeding is off – set ALLOW_SEED=true (only a local or the demo database)");
  }

  // the order matters – every step uses the data of the previous ones
  await seedPackages();
  await seedAddons();
  await seedClients();
  await seedEvents();
  await seedSongs();
  await seedContracts();
  await seedDemoUsers();
}
