import { panchangamWeek } from '@/lib/panchangam'

// No user-supplied dates. The public calendar always starts on today's local date.
export function GET() {
  return Response.json(panchangamWeek(), { headers: { 'Cache-Control': 'no-store' } })
}
