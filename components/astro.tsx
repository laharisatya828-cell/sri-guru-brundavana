'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { siteRoot, type Lang, business, localized } from '@/lib/business'
import type { Week } from '@/lib/panchangam'
import { labels } from '@/content/calendar'

type Props = { l: Lang }

function useWeek() {
  const [week, setWeek] = useState<Week>()
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const request = new AbortController()
    let timer: ReturnType<typeof setTimeout>
    let expires = Infinity
    function refresh() {
      if (Date.now() < expires) return
      setWeek(undefined)
      setAttempt((n) => n + 1)
    }
    async function load() {
      try {
        const started = Date.now()
        const response = await fetch('/api/panchangam', {
          signal: request.signal,
          cache: 'no-store',
        })
        if (!response.ok) throw Error('Calendar unavailable')
        const data: Week = await response.json()
        if (request.signal.aborted) return
        expires = started + data.refreshAfter
        if (expires <= Date.now()) {
          refresh()
          return
        }
        setWeek(data)
        timer = setTimeout(refresh, expires - Date.now() + 50)
      } catch {
        if (!request.signal.aborted) setError(true)
      }
    }
    void load()
    document.addEventListener('visibilitychange', refresh)
    window.addEventListener('pageshow', refresh)
    return () => {
      request.abort()
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', refresh)
      window.removeEventListener('pageshow', refresh)
    }
  }, [attempt])
  return {
    week,
    error,
    retry: () => {
      setError(false)
      setAttempt((n) => n + 1)
    },
  }
}
function WeekStatus({ error, retry }: { error: boolean; retry: () => void }) {
  return error ? (
    <p role="alert">
      We couldn’t load the Panchangam.{' '}
      <button type="button" className="textlink" onClick={retry}>
        Try again
      </button>
    </p>
  ) : (
    <p role="status">Loading the Panchangam…</p>
  )
}
function Values({ rows }: { rows: string[][] }) {
  return (
    <dl className="values" aria-live="polite">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}
export function DailyPanchangam({ l }: Props) {
  const { week, error, retry } = useWeek()
  if (!week)
    return (
      <div className="wrap daily">
        <WeekStatus error={error} retry={retry} />
      </div>
    )
  const { date: day, values } = week.days[0]
  return (
    <section className="wrap daily">
      <div>
        <h2>{l === 'en' ? 'Today’s Panchangam' : 'Ee Roju Panchangam'}</h2>
        <small>
          {business.city[l]} · {localized(day)}
        </small>
      </div>
      {values.length > 0 && (
        <dl>
          {[0, 1, 4, 5].map((i) => (
            <div key={i}>
              <dt>{labels[i][l]}</dt>
              <dd>{values[i]}</dd>
            </div>
          ))}
        </dl>
      )}
      <Link className="textlink" href={siteRoot + '/panchangam'}>
        View 7-Day Panchangam →
      </Link>
    </section>
  )
}

export function Calendar({ l }: Props) {
  const { week, error, retry } = useWeek()
  const [selected, select] = useState('')
  if (!week)
    return (
      <section className="paper">
        <WeekStatus error={error} retry={retry} />
      </section>
    )
  const day = week.days.find((d) => d.date === selected) ?? week.days[0]
  const rows = day.values.map((value, i) => [labels[i][l], value])
  if (day.festival) rows.push([labels[9][l], day.festival])
  if (day.muhurtham) rows.push([labels[10][l], day.muhurtham])
  return (
    <section className="paper">
      <h2>{business.city[l]}</h2>
      <div className="calendarNav" role="group" aria-label="Choose a date">
        {week.days.map(({ date }, i) => {
          const d = new Date(date + 'T12:00:00Z')
          return (
            <button
              key={date}
              type="button"
              aria-pressed={date === day.date}
              onClick={() => select(date)}
            >
              <span>
                {i === 0
                  ? 'Today'
                  : d.toLocaleDateString('en-IN', { timeZone: 'UTC', weekday: 'short' })}
              </span>
              <time dateTime={date}>
                {d.toLocaleDateString('en-IN', { timeZone: 'UTC', month: 'short', day: 'numeric' })}
                <span className="sr-only"> {date.slice(0, 4)}</span>
              </time>
            </button>
          )
        })}
      </div>
      <h3 aria-live="polite">{localized(day.date)}</h3>
      {day.values.length ? (
        <Values rows={rows} />
      ) : (
        <p role="alert">Details are unavailable for this date.</p>
      )}
      {day.source && <p>{day.source}</p>}
      <small>
        Ee vivaraalu Hyderabad lo sooryodayam samayaaniki Lahiri ayanaamshamtho lekkinchinavi.
        Sampradaayaanni batti thedaalu undavachu.
      </small>
      <div>
        <Link className="textlink" href={siteRoot + '/services/muhurtham'}>
          Muhurtham Consultation →
        </Link>
      </div>
    </section>
  )
}
