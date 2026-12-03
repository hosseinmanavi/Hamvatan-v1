import { NextResponse } from 'next/server'

function unavailable() {
  return NextResponse.json(
    { error: { code: 'ADMIN_BACKEND_NOT_CONFIGURED', message: 'API مدیریت هنوز به احراز هویت و پایگاه داده متصل نشده است.' } },
    { status: 503, headers: { 'Cache-Control': 'no-store' } },
  )
}

export const GET = unavailable
export const POST = unavailable
export const PUT = unavailable
export const PATCH = unavailable
export const DELETE = unavailable
