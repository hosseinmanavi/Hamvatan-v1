import bcrypt from 'bcryptjs'
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma' // مسیر را با فایل Prisma خودتان یکی کنید
import { normalizePhone } from '@/lib/auth/phone'
import { createSession } from '@/lib/auth/session'

// برای اینکه زمان پاسخ، وجود یا نبود شماره را لو ندهد
const DUMMY_HASH = bcrypt.hashSync('dummy-password', 12)

export async function POST(req: Request) {
  try {
    const b = await req.json().catch(() => null)
    const phone = normalizePhone(String(b?.phone ?? ''))
    const password = String(b?.password ?? '')

    const user = phone ? await prisma.user.findUnique({ where: { phone } }) : null
    const ok = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH)

    if (!user || !ok) {
      return NextResponse.json({ error: 'شماره موبایل یا رمز عبور نادرست است.' }, { status: 401 })
    }

    await createSession({ userId: user.id, role: user.role, name: user.name })
    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error('[login]', e)
    const detail = process.env.NODE_ENV !== 'production' ? ` (${String(e)})` : ''
    return NextResponse.json({ error: `خطای سرور${detail}` }, { status: 500 })
  }
}