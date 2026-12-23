import "dotenv/config";
import { defineConfig } from "prisma/config";

// Migrations use DIRECT_URL (Supabase session connection, port 5432) when set,
// because the pooled transaction connection (port 6543) does not support them.
// SHADOW_DATABASE_URL is only needed locally: the `prisma dev` server serves a single
// database, so `prisma migrate dev` must use the separate shadow port it provides.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: process.env.DIRECT_URL ?? process.env.DATABASE_URL,
    shadowDatabaseUrl: process.env.SHADOW_DATABASE_URL,
  },
});
