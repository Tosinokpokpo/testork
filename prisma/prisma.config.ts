import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

/**
 * Prisma configuration for connection pooling and advanced features
 * Database URL is loaded from DATABASE_URL environment variable
 */

/**
 * Export singleton instance for use in application
 * This ensures only one database connection pool is created
 */
export const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'production' ? ['error'] : ['error', 'warn'],
});

/**
 * Graceful shutdown handler
 */
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});


