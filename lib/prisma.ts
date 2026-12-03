
import { PrismaClient } from '@/src/generated/prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient
}

function createClient() {
  const ca = process.env.DATABASE_CA_CERT

  if (!ca) {
    throw new Error('DATABASE_CA_CERT environment variable is missing')
  }

  const connectionString = process.env.DATABASE_URL

  if (!connectionString) {
    throw new Error('DATABASE_URL environment variable is missing')
  }

  const adapter = new PrismaPg({
    connectionString: connectionString.split('?')[0],
    ssl: {
      ca,
      rejectUnauthorized: true,
    },
  })

  return new PrismaClient({ adapter })
}

export const prisma =
  globalForPrisma.prisma ?? createClient()

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}
