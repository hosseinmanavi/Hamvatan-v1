
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function checkEnvironment() {
  if (process.env.NODE_ENV !== 'development') {
    return NextResponse.json(
      { error: 'این API در محیط انتشار غیرفعال است.' },
      { status: 404 }
    )
  }

  return null
}

// دریافت فهرست فراخوان‌ها
export async function GET() {
  const blocked = checkEnvironment()
  if (blocked) return blocked

  try {
    const opportunities = await prisma.opportunity.findMany({
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(
      { data: opportunities },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  } catch (error) {
    console.error('OPPORTUNITIES GET ERROR:', error)

    return NextResponse.json(
      { error: 'دریافت فراخوان‌ها ناموفق بود.' },
      { status: 500 }
    )
  }
}

// ثبت فراخوان جدید
export async function POST(request: NextRequest) {
  const blocked = checkEnvironment()
  if (blocked) return blocked

  try {
    const body = await request.json()

    const title = typeof body.title === 'string' ? body.title.trim() : ''
    const description =
      typeof body.description === 'string' ? body.description.trim() : ''
    const type = typeof body.type === 'string' ? body.type.trim() : ''
    const province =
      typeof body.province === 'string' ? body.province.trim() : null
    const city = typeof body.city === 'string' ? body.city.trim() : null

    const capacity = Number(body.capacity ?? 0)
    const deadline = body.deadline ? new Date(body.deadline) : null

    if (!title || !description || !type) {
      return NextResponse.json(
        { error: 'عنوان، توضیحات و نوع فراخوان الزامی هستند.' },
        { status: 400 }
      )
    }

    if (
      title.length > 150 ||
      description.length > 5000 ||
      type.length > 100 ||
      (province && province.length > 100) ||
      (city && city.length > 100)
    ) {
      return NextResponse.json(
        { error: 'طول یکی از فیلدها بیش از حد مجاز است.' },
        { status: 400 }
      )
    }

    if (!Number.isInteger(capacity) || capacity < 0) {
      return NextResponse.json(
        { error: 'ظرفیت باید یک عدد صحیح و غیرمنفی باشد.' },
        { status: 400 }
      )
    }

    if (deadline && Number.isNaN(deadline.getTime())) {
      return NextResponse.json(
        { error: 'تاریخ مهلت ثبت‌نام معتبر نیست.' },
        { status: 400 }
      )
    }

    const opportunity = await prisma.opportunity.create({
      data: {
        title,
        description,
        type,
        province: province || null,
        city: city || null,
        capacity,
        deadline,
        status: 'DRAFT',
      },
    })

    return NextResponse.json(
      { data: opportunity },
      { status: 201 }
    )
  } catch (error) {
    console.error('OPPORTUNITIES POST ERROR:', error)

    return NextResponse.json(
      { error: 'ثبت فراخوان انجام نشد.' },
      { status: 500 }
    )
  }
}

// ویرایش فراخوان
export async function PUT(request: NextRequest) {
  const blocked = checkEnvironment()
  if (blocked) return blocked

  try {
    const body = await request.json()

    const id = typeof body.id === 'string' ? body.id.trim() : ''
    const title = typeof body.title === 'string' ? body.title.trim() : ''
    const description =
      typeof body.description === 'string' ? body.description.trim() : ''
    const type = typeof body.type === 'string' ? body.type.trim() : ''
    const province =
      typeof body.province === 'string' ? body.province.trim() : null
    const city = typeof body.city === 'string' ? body.city.trim() : null

    const capacity = Number(body.capacity ?? 0)
    const deadline = body.deadline ? new Date(body.deadline) : null

    if (!id || !title || !description || !type) {
      return NextResponse.json(
        { error: 'شناسه، عنوان، توضیحات و نوع فراخوان الزامی هستند.' },
        { status: 400 }
      )
    }

    if (
      title.length > 150 ||
      description.length > 5000 ||
      type.length > 100 ||
      (province && province.length > 100) ||
      (city && city.length > 100)
    ) {
      return NextResponse.json(
        { error: 'طول یکی از فیلدها بیش از حد مجاز است.' },
        { status: 400 }
      )
    }

    if (!Number.isInteger(capacity) || capacity < 0) {
      return NextResponse.json(
        { error: 'ظرفیت باید یک عدد صحیح و غیرمنفی باشد.' },
        { status: 400 }
      )
    }

    if (deadline && Number.isNaN(deadline.getTime())) {
      return NextResponse.json(
        { error: 'تاریخ مهلت ثبت‌نام معتبر نیست.' },
        { status: 400 }
      )
    }

    const opportunity = await prisma.opportunity.update({
      where: { id },
      data: {
        title,
        description,
        type,
        province: province || null,
        city: city || null,
        capacity,
        deadline,
      },
    })

    return NextResponse.json({ data: opportunity })
  } catch (error) {
    console.error('OPPORTUNITIES PUT ERROR:', error)

    return NextResponse.json(
      { error: 'ویرایش فراخوان انجام نشد.' },
      { status: 500 }
    )
  }
}

// تغییر وضعیت فراخوان
export async function PATCH(request: NextRequest) {
  const blocked = checkEnvironment()
  if (blocked) return blocked

  try {
    const body = await request.json()
    const id = typeof body.id === 'string' ? body.id.trim() : ''
    const status = typeof body.status === 'string' ? body.status : ''

    const allowedStatuses = ['DRAFT', 'PUBLISHED', 'CLOSED']

    if (!id || !allowedStatuses.includes(status)) {
      return NextResponse.json(
        { error: 'شناسه یا وضعیت فراخوان معتبر نیست.' },
        { status: 400 }
      )
    }

    const opportunity = await prisma.opportunity.update({
      where: { id },
      data: { status },
    })

    return NextResponse.json({ data: opportunity })
  } catch (error) {
    console.error('OPPORTUNITIES PATCH ERROR:', error)

    return NextResponse.json(
      { error: 'تغییر وضعیت فراخوان انجام نشد.' },
      { status: 500 }
    )
  }
}

// حذف فراخوان
export async function DELETE(request: NextRequest) {
  const blocked = checkEnvironment()
  if (blocked) return blocked

  try {
    const id = request.nextUrl.searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: 'شناسه فراخوان ارسال نشده است.' },
        { status: 400 }
      )
    }

    await prisma.opportunity.delete({
      where: { id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('OPPORTUNITIES DELETE ERROR:', error)

    return NextResponse.json(
      { error: 'حذف فراخوان انجام نشد.' },
      { status: 500 }
    )
  }
}
