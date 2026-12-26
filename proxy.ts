import { NextRequest, NextResponse } from 'next/server'
export function proxy(req: NextRequest) {
  const destination = req.nextUrl.clone()
  destination.pathname =
    destination.pathname === '/' ? '/te' : destination.pathname.replace(/^\/en(?=\/|$)/, '/te')
  return NextResponse.redirect(destination, 308)
}
export const config = { matcher: ['/', '/en/:path*'] }
