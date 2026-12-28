import { NextRequest, NextResponse } from 'next/server'
export function proxy(req: NextRequest) {
  const destination = req.nextUrl.clone()
  destination.pathname = '/en'
  return NextResponse.redirect(destination)
}
export const config = { matcher: ['/'] }
