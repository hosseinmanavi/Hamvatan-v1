
import { PrismaClient } from '@/src/generated/prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient
}

function createClient() {
  const ca = process.env.DATABASE_CA_CERT
  const connectionString = process.env.DATABASE_URL

  if (!ca) {
    throw new Error('DATABASE_CA_CERT environment variable is missing')
  }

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

// فقط هنگام اولین استفاده، اتصال ساخته می‌شود.
function getPrismaClient() {
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = createClient()
  }

  return globalForPrisma.prisma
}

// اجازه نمی‌دهیم هنگام Build اتصال دیتابیس ساخته شود.
export const prisma = new Proxy({} as PrismaClient, {
  get(_target, property) {
    const client = getPrismaClient()
    const value = Reflect.get(client, property, client)

    return typeof value === 'function'
      ? value.bind(client)
      : value
  },
})
