import { NextResponse, type NextRequest } from 'next/server'
import { findRouteContract } from '@/lib/api/contracts'

const headers = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }

type RouteContext = { params: Promise<{ path: string[] }> }

async function handle(request: NextRequest, context: RouteContext) {
  const { path } = await context.params
  const contract = findRouteContract(path)
  if (!contract) {
    return NextResponse.json({ error: { code: 'NOT_FOUND', message: 'مسیر API یافت نشد.' } }, { status: 404, headers })
  }
  if (!contract.methods.some((method) => method === request.method)) {
    return NextResponse.json({ error: { code: 'METHOD_NOT_ALLOWED', message: 'این روش برای مسیر موردنظر مجاز نیست.' } }, { status: 405, headers: { ...headers, Allow: contract.methods.join(', ') } })
  }
  return NextResponse.json(
    { error: { code: 'BACKEND_NOT_CONFIGURED', message: 'این API تا پیاده‌سازی احراز هویت، مجوزها و اتصال امن پایگاه داده غیرفعال است.' } },
    { status: 503, headers },
  )
}

export const GET = handle
export const POST = handle
export const PUT = handle
export const PATCH = handle
export const DELETE = handle
