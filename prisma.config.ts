import "dotenv/config";
import { defineConfig, env } from "prisma/config";

// The CLI (migrate deploy on Vercel) needs Neon's direct connection – the migration lock
// times out through the pooler. Neon's direct address is the pooled one without "-pooler";
// locally (and on Hostinger) there is no "-pooler", so the URL stays as it is.
const directUrl = process.env.DATABASE_URL_UNPOOLED ?? env("DATABASE_URL").replace("-pooler.", ".");

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: directUrl,
  },
});
