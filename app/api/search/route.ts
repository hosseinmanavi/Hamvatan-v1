
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const rawQuery = request.nextUrl.searchParams.get('q') || ''
    const q = rawQuery.trim()

    if (!q) {
      return NextResponse.json(
        { error: 'لطفاً عبارت موردنظر را وارد کنید.' },
        { status: 400 }
      )
    }

    if (q.length > 100) {
      return NextResponse.json(
        { error: 'عبارت جست‌وجو نباید بیشتر از ۱۰۰ کاراکتر باشد.' },
        { status: 400 }
      )
    }

    const [needs, projects, opportunities] = await Promise.all([
      prisma.activity.findMany({
        where: {
          status: 'APPROVED',
          OR: [
            { title: { contains: q, mode: 'insensitive' } },
            { description: { contains: q, mode: 'insensitive' } },
            { province: { contains: q, mode: 'insensitive' } },
            { city: { contains: q, mode: 'insensitive' } },
            { skill: { contains: q, mode: 'insensitive' } },
          ],
        },
        select: {
          id: true,
          title: true,
          description: true,
          province: true,
          city: true,
          skill: true,
          createdAt: true,
        },
        orderBy: { createdAt: 'desc' },
        take: 20,
      }),

      prisma.project.findMany({
        where: {
          status: 'PUBLISHED',
          OR: [
            { title: { contains: q, mode: 'insensitive' } },
            { description: { contains: q, mode: 'insensitive' } },
            { province: { contains: q, mode: 'insensitive' } },
            { city: { contains: q, mode: 'insensitive' } },
          ],
        },
        select: {
          id: true,
          title: true,
          description: true,
          province: true,
          city: true,
          createdAt: true,
        },
        orderBy: { createdAt: 'desc' },
        take: 20,
      }),

      prisma.opportunity.findMany({
        where: {
          status: 'PUBLISHED',
          OR: [
            { title: { contains: q, mode: 'insensitive' } },
            { description: { contains: q, mode: 'insensitive' } },
            { type: { contains: q, mode: 'insensitive' } },
            { province: { contains: q, mode: 'insensitive' } },
            { city: { contains: q, mode: 'insensitive' } },
          ],
        },
        select: {
          id: true,
          title: true,
          description: true,
          type: true,
          province: true,
          city: true,
          deadline: true,
          createdAt: true,
        },
        orderBy: { createdAt: 'desc' },
        take: 20,
      }),
    ])

    const results = [
      ...needs.map((item) => ({
        ...item,
        category: 'نیاز مردمی',
      })),

      ...projects.map((item) => ({
        ...item,
        category: 'پروژه',
      })),

      ...opportunities.map((item) => ({
        ...item,
        category: 'فرصت همکاری',
      })),
    ].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )

    return NextResponse.json(
      {
        query: q,
        total: results.length,
        counts: {
          needs: needs.length,
          projects: projects.length,
          opportunities: opportunities.length,
        },
        results,
      },
      {
        headers: {
          'Cache-Control': 'no-store',
        },
      }
    )
  } catch (error) {
    console.error('SEARCH API ERROR:', error)

    return NextResponse.json(
      { error: 'در جست‌وجوی اطلاعات مشکلی پیش آمد.' },
      { status: 500 }
    )
  }
}
