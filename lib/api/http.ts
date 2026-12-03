import { NextResponse } from 'next/server'

const headers = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }

export function apiError(status: number, code: string, message: string) {
  return NextResponse.json({ error: { code, message } }, { status, headers })
}

export function apiData(data: unknown, status = 200) {
  return NextResponse.json({ data }, { status, headers })
}

export function unavailable() {
  return apiError(503, 'BACKEND_NOT_CONFIGURED', 'اتصال امن پایگاه داده و احراز هویت هنوز پیکربندی نشده است.')
}

export function pagination(url: string) {
  const search = new URL(url).searchParams
  const pageValue = search.get('page') ?? '1'
  const limitValue = search.get('limit') ?? '20'
  if (!/^[1-9]\d*$/.test(pageValue) || !/^[1-9]\d*$/.test(limitValue)) return null
  const page = Number(pageValue)
  const take = Number(limitValue)
  if (!Number.isSafeInteger(page) || page > 10000 || !Number.isSafeInteger(take) || take > 100) return null
  return { skip: (page - 1) * take, take }
}
