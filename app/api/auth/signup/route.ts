import bcrypt from 'bcryptjs'
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma' // مسیر را با فایل Prisma خودتان یکی کنید
import { normalizePhone } from '@/lib/auth/phone'
import { createSession } from '@/lib/auth/session'

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status })

export async function POST(req: Request) {
  try {
    const b = await req.json().catch(() => null)
    const name = String(b?.name ?? '').trim()
    const phone = normalizePhone(String(b?.phone ?? ''))
    const password = String(b?.password ?? '')

    if (name.length < 2) return fail('نام را وارد کنید.')
    if (!phone) return fail('شماره موبایل معتبر نیست. مثال: ۰۹۱۲۱۲۳۴۵۶۷')
    if (password.length < 8) return fail('رمز عبور باید حداقل ۸ کاراکتر باشد.')
    if (password.length > 72) return fail('رمز عبور بیش از حد طولانی است.')

    if (await prisma.user.findUnique({ where: { phone } })) {
      return fail('این شماره قبلاً ثبت‌نام کرده است. وارد شوید.', 409)
    }

    const user = await prisma.user.create({
      data: { name, phone, passwordHash: await bcrypt.hash(password, 12) },
    })
    await createSession({ userId: user.id, role: user.role, name: user.name })
    return NextResponse.json({ ok: true }, { status: 201 })
  } catch (e) {
    console.error('[signup]', e)
    if ((e as { code?: string }).code === 'P2002') {
      return fail('این شماره قبلاً ثبت‌نام کرده است. وارد شوید.', 409)
    }
    return fail('مشکلی در سرور رخ داد. دوباره تلاش کنید.', 500)
  }
}