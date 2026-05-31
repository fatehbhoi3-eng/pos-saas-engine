/**
 * Path: packages/db-cloud/src/client.ts
 * Purpose: Singleton Prisma Client to prevent connection exhaustion in dev.
 * Last Modified: 2026-05-30
 */

import { PrismaClient } from '@prisma/client';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

export * from '@prisma/client';