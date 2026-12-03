import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function checkEnvironment() {
  if (process.env.NODE_ENV !== 'development') {
    return NextResponse.json(
      { error: 'این API در محیط انتشار غیرفعال است.' },
      { status: 404 },
    )
  }

  return null
}

export async function GET() {
  const blocked = checkEnvironment()
  if (blocked) return blocked

  try {
    const activities = await prisma.activity.findMany({
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(
      { data: activities },
      { headers: { 'Cache-Control': 'no-store' } },
    )
  } catch {
    return NextResponse.json(
      { error: 'دریافت اطلاعات با مشکل مواجه شد.' },
      { status: 500 },
    )
  }
}

export async function POST(request: NextRequest) {
  const blocked = checkEnvironment()
  if (blocked) return blocked

  try {
    const body = await request.json()

    const title = typeof body.title === 'string' ? body.title.trim() : ''
    const description =
      typeof body.description === 'string' ? body.description.trim() : ''
    const province =
      typeof body.province === 'string' ? body.province.trim() : ''
    const city = typeof body.city === 'string' ? body.city.trim() : ''
    const skill = typeof body.skill === 'string' ? body.skill.trim() : ''
    const neighborhood =
      typeof body.neighborhood === 'string'
        ? body.neighborhood.trim()
        : ''

    if (!title || !description || !province || !city || !skill) {
      return NextResponse.json(
        { error: 'لطفاً فیلدهای ضروری را تکمیل کنید.' },
        { status: 400 },
      )
    }

    const activity = await prisma.activity.create({
      data: {
        title,
        description,
        province,
        city,
        skill,
        neighborhood: neighborhood || null,
        status: 'PENDING',
      },
    })

    return NextResponse.json({ data: activity }, { status: 201 })
  } catch {
    return NextResponse.json(
      { error: 'ثبت نیاز انجام نشد.' },
      { status: 500 },
    )
  }
}

export async function PUT(request: NextRequest) {
  const blocked = checkEnvironment()
  if (blocked) return blocked

  try {
    const body = await request.json()

    const id = typeof body.id === 'string' ? body.id.trim() : ''
    const title = typeof body.title === 'string' ? body.title.trim() : ''
    const description =
      typeof body.description === 'string' ? body.description.trim() : ''
    const province =
      typeof body.province === 'string' ? body.province.trim() : ''
    const city = typeof body.city === 'string' ? body.city.trim() : ''
    const skill = typeof body.skill === 'string' ? body.skill.trim() : ''
    const neighborhood =
      typeof body.neighborhood === 'string' ? body.neighborhood.trim() : ''

    if (!id) {
      return NextResponse.json(
        { error: 'شناسه نیاز ارسال نشده است.' },
        { status: 400 },
      )
    }

    if (!title || !description || !province || !city || !skill) {
      return NextResponse.json(
        { error: 'لطفاً فیلدهای ضروری را تکمیل کنید.' },
        { status: 400 },
      )
    }

    const activity = await prisma.activity.update({
      where: { id },
      data: {
        title,
        description,
        province,
        city,
        skill,
        neighborhood: neighborhood || null,
      },
    })

    return NextResponse.json({ data: activity })
  } catch {
    return NextResponse.json(
      { error: 'ویرایش نیاز انجام نشد. ممکن است این نیاز وجود نداشته باشد.' },
      { status: 500 },
    )
  }
}

export async function PATCH(request: NextRequest) {
  const blocked = checkEnvironment()
  if (blocked) return blocked

  try {
    const body = await request.json()
    const id = typeof body.id === 'string' ? body.id.trim() : ''

    if (!id) {
      return NextResponse.json(
        { error: 'شناسه نیاز ارسال نشده است.' },
        { status: 400 },
      )
    }

    const activity = await prisma.activity.update({
      where: { id },
      data: { status: 'APPROVED' },
    })

    return NextResponse.json({ data: activity })
  } catch {
    return NextResponse.json(
      { error: 'تأیید نیاز انجام نشد.' },
      { status: 500 },
    )
  }
}

export async function DELETE(request: NextRequest) {
  const blocked = checkEnvironment()
  if (blocked) return blocked

  try {
    const id = request.nextUrl.searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: 'شناسه نیاز ارسال نشده است.' },
        { status: 400 },
      )
    }

    await prisma.activity.delete({ where: { id } })

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json(
      { error: 'حذف نیاز انجام نشد.' },
      { status: 500 },
    )
  }
}
