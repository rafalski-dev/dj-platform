import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // the CLI (migrate deploy on Vercel) should use Neon's direct connection, not the pooler;
    // locally there is no DATABASE_URL_UNPOOLED, so it falls back to DATABASE_URL
    url: process.env.DATABASE_URL_UNPOOLED ?? env("DATABASE_URL"),
  },
});
