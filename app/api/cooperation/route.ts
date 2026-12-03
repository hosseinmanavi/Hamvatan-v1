
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  return NextResponse.json({
    success: true,
    message: 'API درخواست همکاری فعال است.',
  })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const fullName = String(body.fullName || '').trim()
    const phone = String(body.phone || '').trim()
    const email = String(body.email || '').trim()
    const cooperationType = String(body.cooperationType || '').trim()
    const skills = String(body.skills || '').trim()
    const province = String(body.province || '').trim()
    const city = String(body.city || '').trim()
    const description = String(body.description || '').trim()

    if (!fullName || !phone || !cooperationType || !description) {
      return NextResponse.json(
        { error: 'لطفاً فیلدهای ضروری را تکمیل کنید.' },
        { status: 400 }
      )
    }

    if (!/^09\d{9}$/.test(phone)) {
      return NextResponse.json(
        { error: 'شماره موبایل معتبر نیست.' },
        { status: 400 }
      )
    }

    const data = await prisma.cooperationRequest.create({
      data: {
        fullName,
        phone,
        email: email || null,
        cooperationType,
        skills: skills || null,
        province: province || null,
        city: city || null,
        description,
      },
    })

    return NextResponse.json(
      {
        success: true,
        message: 'درخواست همکاری شما با موفقیت ثبت شد.',
        data: { id: data.id },
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('COOPERATION REQUEST ERROR:', error)

    return NextResponse.json(
      {
        error: 'ثبت درخواست با مشکل مواجه شد.',
        details:
          process.env.NODE_ENV === 'development'
            ? error instanceof Error
              ? error.message
              : String(error)
            : undefined,
      },
      { status: 500 }
    )
  }
}
