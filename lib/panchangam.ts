import { karanas, reviewed, stars, tithis, yogas } from '@/content/calendar'
import { panchangam } from './astro'
import { today, business, type Lang } from './business'

function calendarValues(day: string, l: Lang) {
  try {
    const d = panchangam(day)
    const clock = (date: Date) =>
      new Date(+date + 30000).toLocaleTimeString('en-IN', {
        timeZone: business.timeZone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      })
    const paksha = d.tithi < 15 ? (l === 'en' ? 'Shukla' : 'శుక్ల') : l === 'en' ? 'Krishna' : 'కృష్ణ'
    return [
      paksha + ' ' + tithis[d.tithi === 29 ? 15 : d.tithi % 15][l],
      stars[d.star][l],
      yogas[d.yoga][l],
      karanas[d.karana][l],
      clock(d.sunrise),
      clock(d.sunset),
      ...[d.rahu, d.yama, d.gulika].map((r) => r.map(clock).join(' – ')),
    ]
  } catch {
    return []
  }
}

export function panchangamWeek(now = new Date(), l: Lang = 'en') {
  const start = Date.parse(today(now) + 'T00:00:00Z')
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(start + i * 86400000).toISOString().slice(0, 10)
    const entry = reviewed[date]
    return {
      date,
      values: calendarValues(date, l),
      festival: entry?.festival?.[l],
      muhurtham: entry?.muhurtham?.[l],
      source: entry?.source[l],
    }
  })
  const expires = Date.parse(days[1].date + 'T00:00:00+05:30')
  return { days, refreshAfter: expires - now.getTime() }
}
export type Week = ReturnType<typeof panchangamWeek>
