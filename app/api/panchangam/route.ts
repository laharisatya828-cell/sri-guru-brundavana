import { panchangamWeek } from '@/lib/panchangam'

// No user-supplied dates. The public calendar always starts on today's local date.
export function GET(request: Request) {
  return Response.json(
    panchangamWeek(
      new Date(),
      new URL(request.url).searchParams.get('lang') === 'te' ? 'te' : 'en',
    ),
    { headers: { 'Cache-Control': 'no-store' } },
  )
}
