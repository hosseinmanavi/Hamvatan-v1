
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

function checkEnvironment() {
  if (process.env.NODE_ENV !== 'development') {
    return NextResponse.json(
      { error: 'این API در محیط توسعه قابل استفاده است.' },
      { status: 404 }
    )
  }

  return null
}

// دریافت فهرست داوطلبان
export async function GET() {
  const blocked = checkEnvironment()
  if (blocked) return blocked

  try {
    const data = await prisma.volunteer.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json({
      success: true,
      data,
    })
  } catch (error) {
    console.error('VOLUNTEERS GET ERROR:', error)

    return NextResponse.json(
      { error: 'دریافت فهرست داوطلبان ناموفق بود.' },
      { status: 500 }
    )
  }
}

// تغییر وضعیت فعال یا غیرفعال داوطلب
export async function PATCH(request: NextRequest) {
  const blocked = checkEnvironment()
  if (blocked) return blocked

  try {
    const body = await request.json()

    const id = typeof body.id === 'string' ? body.id.trim() : ''
    const status = typeof body.status === 'string' ? body.status : ''

    const allowedStatuses = ['ACTIVE', 'INACTIVE']

    if (!id) {
      return NextResponse.json(
        { error: 'شناسه داوطلب معتبر نیست.' },
        { status: 400 }
      )
    }

    if (!allowedStatuses.includes(status)) {
      return NextResponse.json(
        { error: 'وضعیت داوطلب معتبر نیست.' },
        { status: 400 }
      )
    }

    const data = await prisma.volunteer.update({
      where: { id },
      data: { status },
    })

    return NextResponse.json({
      success: true,
      message: 'وضعیت داوطلب با موفقیت تغییر کرد.',
      data,
    })
  } catch (error) {
    console.error('VOLUNTEERS PATCH ERROR:', error)

    return NextResponse.json(
      { error: 'تغییر وضعیت داوطلب ناموفق بود.' },
      { status: 500 }
    )
  }
}
