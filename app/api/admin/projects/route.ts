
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

// دریافت پروژه‌ها و نیازهای تأییدشده
export async function GET() {
  const blocked = checkEnvironment()
  if (blocked) return blocked

  try {
    const [projects, needs] = await Promise.all([
      prisma.project.findMany({
        include: {
          activity: {
            select: {
              id: true,
              title: true,
              province: true,
              city: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),

      prisma.activity.findMany({
        where: { status: 'APPROVED' },
        select: {
          id: true,
          title: true,
          province: true,
          city: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
    ])

    return NextResponse.json(
      { data: projects, needs },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  } catch (error) {
    console.error('PROJECTS GET ERROR:', error)

    return NextResponse.json(
      {
        error: 'دریافت اطلاعات پروژه‌ها ناموفق بود.',
        details:
          error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    )
  }
}

// ثبت پروژه جدید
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
    const activityId =
      typeof body.activityId === 'string' && body.activityId.trim()
        ? body.activityId.trim()
        : null

    if (!title || !description || !province || !city) {
      return NextResponse.json(
        { error: 'لطفاً فیلدهای ضروری را تکمیل کنید.' },
        { status: 400 }
      )
    }

    if (
      title.length > 150 ||
      description.length > 5000 ||
      province.length > 100 ||
      city.length > 100
    ) {
      return NextResponse.json(
        { error: 'طول یکی از فیلدها بیش از حد مجاز است.' },
        { status: 400 }
      )
    }

    if (activityId) {
      const relatedNeed = await prisma.activity.findFirst({
        where: { id: activityId, status: 'APPROVED' },
        select: { id: true },
      })

      if (!relatedNeed) {
        return NextResponse.json(
          { error: 'نیاز انتخاب‌شده وجود ندارد یا تأیید نشده است.' },
          { status: 400 }
        )
      }
    }

    const project = await prisma.project.create({
      data: {
        title,
        description,
        province,
        city,
        activityId,
        status: 'DRAFT',
      },
      include: { activity: true },
    })

    return NextResponse.json({ data: project }, { status: 201 })
  } catch (error) {
    console.error('PROJECTS POST ERROR:', error)

    return NextResponse.json(
      {
        error: 'ثبت پروژه انجام نشد.',
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    )
  }
}

// ویرایش پروژه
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
    const activityId =
      typeof body.activityId === 'string' && body.activityId.trim()
        ? body.activityId.trim()
        : null

    if (!id || !title || !description || !province || !city) {
      return NextResponse.json(
        { error: 'لطفاً فیلدهای ضروری را تکمیل کنید.' },
        { status: 400 }
      )
    }

    if (
      title.length > 150 ||
      description.length > 5000 ||
      province.length > 100 ||
      city.length > 100
    ) {
      return NextResponse.json(
        { error: 'طول یکی از فیلدها بیش از حد مجاز است.' },
        { status: 400 }
      )
    }

    if (activityId) {
      const relatedNeed = await prisma.activity.findFirst({
        where: { id: activityId, status: 'APPROVED' },
        select: { id: true },
      })

      if (!relatedNeed) {
        return NextResponse.json(
          { error: 'نیاز انتخاب‌شده وجود ندارد یا تأیید نشده است.' },
          { status: 400 }
        )
      }
    }

    const project = await prisma.project.update({
      where: { id },
      data: {
        title,
        description,
        province,
        city,
        activityId,
      },
      include: { activity: true },
    })

    return NextResponse.json({ data: project })
  } catch (error) {
    console.error('PROJECTS PUT ERROR:', error)

    return NextResponse.json(
      {
        error: 'ویرایش پروژه انجام نشد.',
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    )
  }
}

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
        { error: 'شناسه یا وضعیت پروژه معتبر نیست.' },
        { status: 400 }
      )
    }

    const project = await prisma.project.update({
      where: { id },
      data: { status },
    })

    return NextResponse.json({
      success: true,
      data: project,
    })
  } catch (error) {
    console.error('PROJECTS PATCH ERROR:', error)

    return NextResponse.json(
      {
        error: 'تغییر وضعیت پروژه انجام نشد.',
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    )
  }
}
// حذف پروژه
export async function DELETE(request: NextRequest) {
  const blocked = checkEnvironment()
  if (blocked) return blocked

  try {
    const id = request.nextUrl.searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: 'شناسه پروژه ارسال نشده است.' },
        { status: 400 }
      )
    }

    await prisma.project.delete({
      where: { id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('PROJECTS DELETE ERROR:', error)

    return NextResponse.json(
      {
        error: 'حذف پروژه انجام نشد.',
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    )
  }
}
