import fs from 'node:fs'
import path from 'node:path'
import { PrismaClient } from '@/src/generated/prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient }

function createClient() {
  const ca = fs.readFileSync(path.join(process.cwd(), 'ca.pem'), 'utf-8')

  const adapter = new PrismaPg({
    // بخش ?sslmode=... را حذف می‌کنیم تا روی تنظیم ssl پایین غلبه نکند
    connectionString: process.env.DATABASE_URL?.split('?')[0],
    ssl: { ca, rejectUnauthorized: true },
  })
  return new PrismaClient({ adapter })
}

export const prisma = globalForPrisma.prisma ?? createClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma