import { NextRequest, NextResponse } from 'next/server'
export function proxy(req: NextRequest) {
  const lang = req.cookies.get('lang')?.value === 'te' ? 'te' : 'en'
  return NextResponse.redirect(new URL('/' + lang + req.nextUrl.search, req.url), {
    headers: { 'Cache-Control': 'private, no-store' },
  })
}
export const config = { matcher: '/' }
