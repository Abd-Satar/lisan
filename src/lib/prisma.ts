import "server-only";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";
import { pgConfig } from "@/lib/db-config";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient; prismaClass?: typeof PrismaClient };

function createClient() {
  // DATABASE_POOL_MAX caps connections per instance. On Vercel with Supabase's pooler a small
  // pool is enough; the local `prisma dev` database needs 1, as it accepts one connection at a time.
  const max = Number(process.env.DATABASE_POOL_MAX) || undefined;
  const adapter = new PrismaPg(pgConfig(process.env.DATABASE_URL, { max }));
  return new PrismaClient({ adapter });
}

// Reuse one client per process; hot reload in development would otherwise open new pools.
// After `prisma generate` the client class is new, so the cached client (which still knows
// the old schema) is closed and replaced instead of failing with "Unknown field".
const cached = globalForPrisma.prismaClass === PrismaClient ? globalForPrisma.prisma : undefined;
if (!cached && globalForPrisma.prisma) void globalForPrisma.prisma.$disconnect();

export const prisma = cached ?? createClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
  globalForPrisma.prismaClass = PrismaClient;
}
