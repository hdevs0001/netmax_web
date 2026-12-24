import 'server-only'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '@/lib/generated/prisma/client'

const globalForDb = globalThis as unknown as { prisma?: PrismaClient }

/** Created on first use so `next build` works without database credentials. */
export function db(): PrismaClient {
  if (!globalForDb.prisma) {
    const connectionString = process.env.DATABASE_URL
    if (!connectionString) throw new Error('DATABASE_URL is not set')
    globalForDb.prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString, max: 5 }) })
  }
  return globalForDb.prisma
}
