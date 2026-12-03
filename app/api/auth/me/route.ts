import { NextResponse } from 'next/server'
import { getSession } from '@/lib/auth/session'

export const dynamic = 'force-dynamic'

export async function GET() {
  const s = await getSession()
  return NextResponse.json({ user: s ? { name: s.name, role: s.role } : null })
}