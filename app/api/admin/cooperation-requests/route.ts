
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

// دریافت فهرست درخواست‌های همکاری
export async function GET() {
  const blocked = checkEnvironment()
  if (blocked) return blocked

  try {
    const data = await prisma.cooperationRequest.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json({
      success: true,
      data,
    })
  } catch (error) {
    console.error('COOPERATION REQUESTS GET ERROR:', error)

    return NextResponse.json(
      { error: 'دریافت درخواست‌های همکاری ناموفق بود.' },
      { status: 500 }
    )
  }
}

// تغییر وضعیت درخواست، یادداشت مدیر و همگام‌سازی داوطلب
export async function PATCH(request: NextRequest) {
  const blocked = checkEnvironment()
  if (blocked) return blocked

  try {
    const body = await request.json()

    const id = typeof body.id === 'string' ? body.id.trim() : ''
    const status = typeof body.status === 'string' ? body.status : ''

    const adminNote =
      typeof body.adminNote === 'string'
        ? body.adminNote.trim()
        : undefined

    const allowedStatuses = ['PENDING', 'APPROVED', 'REJECTED']

    if (!id) {
      return NextResponse.json(
        { error: 'شناسه درخواست معتبر نیست.' },
        { status: 400 }
      )
    }

    if (status && !allowedStatuses.includes(status)) {
      return NextResponse.json(
        { error: 'وضعیت انتخاب‌شده معتبر نیست.' },
        { status: 400 }
      )
    }

    if (!status && adminNote === undefined) {
      return NextResponse.json(
        { error: 'تغییری برای ذخیره ارسال نشده است.' },
        { status: 400 }
      )
    }

    const data = await prisma.$transaction(async (tx) => {
      // ابتدا درخواست همکاری را به‌روزرسانی می‌کنیم
      const updatedRequest = await tx.cooperationRequest.update({
        where: { id },
        data: {
          ...(status ? { status } : {}),
          ...(adminNote !== undefined ? { adminNote } : {}),
        },
      })

      // فقط در صورت تغییر وضعیت، داوطلب را همگام می‌کنیم
      if (status === 'APPROVED') {
        await tx.volunteer.upsert({
          where: {
            cooperationRequestId: id,
          },
          create: {
            fullName: updatedRequest.fullName,
            phone: updatedRequest.phone,
            email: updatedRequest.email,
            cooperationType: updatedRequest.cooperationType,
            skills: updatedRequest.skills,
            province: updatedRequest.province,
            city: updatedRequest.city,
            description: updatedRequest.description,
            status: 'ACTIVE',
            cooperationRequestId: id,
          },
          update: {
            fullName: updatedRequest.fullName,
            phone: updatedRequest.phone,
            email: updatedRequest.email,
            cooperationType: updatedRequest.cooperationType,
            skills: updatedRequest.skills,
            province: updatedRequest.province,
            city: updatedRequest.city,
            description: updatedRequest.description,
            status: 'ACTIVE',
          },
        })
      } else if (status) {
        // اگر درخواست رد یا به حالت انتظار برگردد،
        // داوطلب مرتبط غیرفعال می‌شود.
        await tx.volunteer.updateMany({
          where: {
            cooperationRequestId: id,
          },
          data: {
            status: 'INACTIVE',
          },
        })
      }

      return updatedRequest
    })

    return NextResponse.json({
      success: true,
      message: 'درخواست همکاری با موفقیت به‌روزرسانی شد.',
      data,
    })
  } catch (error) {
    console.error('COOPERATION REQUESTS PATCH ERROR:', error)

    return NextResponse.json(
      { error: 'به‌روزرسانی درخواست همکاری ناموفق بود.' },
      { status: 500 }
    )
  }
}
