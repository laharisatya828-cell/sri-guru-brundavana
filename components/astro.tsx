'use client'
import { useEffect, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { type Lang, business, localized, pair as p, today } from '@/lib/business'
import { chart, cities, nadi, nadiScore, numerology, panchangam, rashi } from '@/lib/astro'
import {
  karanas,
  labels,
  planets,
  reviewed,
  stars,
  tithis,
  toolIds,
  tools,
  yogas,
} from '@/content/calendar'
import { signs } from '@/content/signs'
import { pages } from '@/content/ui'
const missing = p('No verified entry available', 'ధృవీకరించిన సమాచారం అందుబాటులో లేదు')
type Props = { l: Lang }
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
function calendarValues(day: string, l: Lang) {
  try {
    const d = panchangam(day)
    const clock = (date: Date) =>
      new Date(+date + 30000).toLocaleTimeString(l + '-IN', {
        timeZone: business.timeZone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      })
    const paksha = d.tithi < 15 ? p('Shukla', 'శుక్ల') : p('Krishna', 'కృష్ణ')
    return [
      paksha[l] + ' ' + tithis[d.tithi === 29 ? 15 : d.tithi % 15][l],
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
export function DailyPanchangam({ l }: Props) {
  const [day, setDay] = useState(today)
  useEffect(() => {
    const id = setInterval(() => setDay(today()), 30000)
    return () => clearInterval(id)
  }, [])
  const values = calendarValues(day, l)
  return (
    <section className="wrap daily">
      <div>
        <h2>{l === 'en' ? 'Today’s Panchangam' : 'నేటి పంచాంగం'}</h2>
        <small>
          {business.city[l]} · {localized(day, l)} · IST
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
      <Link className="textlink" href={'/' + l + '/panchangam'}>
        {l === 'en' ? 'Full Panchangam' : 'పూర్తి పంచాంగం'} →
      </Link>
    </section>
  )
}
export function Calendar({ l, only = false }: Props & { only?: boolean }) {
  const [day, set] = useState(today)
  const valid = day >= '1950-01-01' && day <= '2099-12-31'
  const shiftDay = (offset: number) => {
    if (!valid) return
    const date = new Date(day + 'T12:00:00Z')
    date.setUTCDate(date.getUTCDate() + offset)
    set(date.toISOString().slice(0, 10))
  }
  const entries = valid ? reviewed[day] : undefined
  const values = valid
    ? [
        ...calendarValues(day, l),
        entries?.festival?.[l] ?? missing[l],
        entries?.muhurtham?.[l] ?? missing[l],
      ]
    : []
  return (
    <section className="paper">
      <h2>{business.city[l]}</h2>
      <p>{l === 'en' ? 'India Standard Time · Asia/Kolkata' : 'భారత ప్రామాణిక సమయం · కోల్‌కతా'}</p>
      <label>
        {l === 'en' ? 'Choose a date' : 'తేదీ ఎంచుకోండి'}
        <input
          type="date"
          min="1950-01-01"
          max="2099-12-31"
          value={day}
          onChange={(e) => set(e.target.value)}
        />
      </label>
      <div className="calendarNav">
        <button
          type="button"
          disabled={!valid || day === '1950-01-01'}
          onClick={() => shiftDay(-1)}
        >
          {l === 'en' ? '← Previous' : '← ముందు రోజు'}
        </button>
        <button type="button" onClick={() => set(today())}>
          {l === 'en' ? 'Today' : 'నేడు'}
        </button>
        <button type="button" disabled={!valid || day === '2099-12-31'} onClick={() => shiftDay(1)}>
          {l === 'en' ? 'Next →' : 'తరువాత →'}
        </button>
      </div>
      {only && (
        <p>
          {l === 'en'
            ? 'These Hyderabad timings are for reference. A personal Muhurtham depends on the occasion and the people involved.'
            : 'ఈ హైదరాబాద్ సమయాలు సూచన కోసం మాత్రమే. వ్యక్తిగత ముహూర్తం కార్యక్రమం, పాల్గొనే వారి వివరాలపై ఆధారపడి ఉంటుంది.'}
        </p>
      )}
      {values.length === 11 ? (
        <>
          <h3>{localized(day, l)}</h3>
          <Values
            rows={labels.flatMap((k, i) =>
              (i < 9 || values[i] !== missing[l]) &&
              (!only || [0, 1, 4, 5, 6, 7, 8, 10].includes(i))
                ? [[k[l], values[i]]]
                : [],
            )}
          />
        </>
      ) : (
        <p role="alert">{missing[l]} · 1950 – 2099</p>
      )}
      {entries && <p>{entries.source[l]}</p>}
      {valid && (
        <small>
          {l === 'en'
            ? 'Approximate values at local sunrise, calculated with Astronomy Engine and a Lahiri ayanamsa approximation. Times are rounded to the nearest minute. Traditions may differ near transitions.'
            : 'స్థానిక సూర్యోదయానికి లాహిరి అయనాంశం ఆధారంగా ఖగోళ గణనలతో లెక్కించిన సుమారు విలువలు. సమయాలు దగ్గరి నిమిషానికి చూపించాం. మార్పు సమయాల్లో సంప్రదాయాల ప్రకారం తేడాలు ఉండవచ్చు.'}
        </small>
      )}
      <div>
        <Link className="textlink" href={'/' + l + '/services/muhurtham'}>
          {l === 'en' ? 'Discuss a personal Muhurtham' : 'మీ ముహూర్తం గురించి చర్చించండి'} →
        </Link>
      </div>
    </section>
  )
}
function Birth({ l, num = false }: { num?: boolean } & Props) {
  const [custom, choose] = useState(false)
  return (
    <div className="fields">
      <label>
        {l === 'en' ? 'Date of birth' : 'జన్మ తేదీ'}
        <input required type="date" name="day" min="1950-01-01" max={today()} />
      </label>
      {!num && (
        <>
          <label>
            {l === 'en' ? 'Time of birth (IST)' : 'జన్మ సమయం (భారత కాలమానం)'}
            <input required type="time" name="time" />
          </label>
          <label className="wide">
            {l === 'en' ? 'Place of birth (India)' : 'జన్మస్థలం (భారతదేశం)'}
            <select name="city" onChange={(e) => choose(e.target.value === 'custom')}>
              {cities.map(([en, te], i) => (
                <option key={en} value={i}>
                  {l === 'en' ? en : te}
                </option>
              ))}
              <option value="custom">
                {l === 'en'
                  ? 'Other Indian location · coordinates'
                  : 'ఇతర భారతీయ ప్రదేశం · అక్షాంశం, రేఖాంశం'}
              </option>
            </select>
          </label>
          <label hidden={!custom} style={{ display: custom ? 'block' : 'none' }}>
            {l === 'en' ? 'Latitude (°N)' : 'ఉత్తర అక్షాంశం'}
            <input name="lat" type="number" step="any" required={custom} min={6} max={38} />
          </label>
          <label hidden={!custom} style={{ display: custom ? 'block' : 'none' }}>
            {l === 'en' ? 'Longitude (°E)' : 'తూర్పు రేఖాంశం'}
            <input name="lng" type="number" step="any" required={custom} min={68} max={98} />
          </label>
        </>
      )}
    </div>
  )
}
function results(data: FormData, id: number, l: Lang) {
  const days = data.getAll('day').map(String)
  if (id === 4)
    return [
      [
        l === 'en' ? 'Life path number · digit sum' : 'జీవిత పథ సంఖ్య · అంకెల మొత్తం',
        String(numerology(days[0])),
      ],
    ]
  const charts = days.map((day, i) => {
    const city = data.getAll('city')[i]
    const lat = city === 'custom' ? Number(data.getAll('lat')[i]) : cities[Number(city)][2]
    const lng = city === 'custom' ? Number(data.getAll('lng')[i]) : cities[Number(city)][3]
    const time = new Date(day + 'T' + data.getAll('time')[i] + ':00+05:30')
    if (+time > Date.now()) throw Error('date')
    return chart(time, lat, lng)
  })
  const [a, b] = charts
  const info = [
    [l === 'en' ? 'Rashi (Moon sign)' : tools[1][l], signs[a.moonSign][l]],
    [labels[1][l], stars[a.star][l] + ' · ' + (l === 'en' ? 'Pada ' : 'పాదం ') + a.pada],
  ]
  switch (id) {
    case 1:
      return [info[0]]
    case 2:
      return [info[1]]
    case 3:
      return [
        ...charts.map((c, i) => [
          (l === 'en' ? 'Person ' : 'వ్యక్తి ') + (i + 1),
          stars[c.star][l] +
            ' · ' +
            [p('Adi', 'ఆది'), p('Madhya', 'మధ్య'), p('Antya', 'అంత్య')][nadi(c.star)][l],
        ]),
        [l === 'en' ? 'Nadi Koota only' : 'నాడీ కూటం మాత్రమే', nadiScore(a.star, b.star) + ' / 8'],
      ]
    case 5:
      return [[l === 'en' ? 'Tropical Sun sign' : 'సాయన సూర్య రాశి', signs[a.western][l]]]
    default:
      return [
        ...info,
        ...a.positions.map((n, i) => [
          planets[i][l],
          signs[rashi(n)][l] + ' · ' + (n % 30).toFixed(2) + '°',
        ]),
      ]
  }
}
const hints = [
  p('Sidereal D1 chart with mean lunar nodes.', 'నిరయన రాశి చక్రం. రాహు కేతువులకు మధ్యమ స్థానాలు.'),
  p('The sidereal sign occupied by the Moon at birth.', 'జన్మ సమయంలో చంద్రుడు ఉన్న నిరయన రాశి.'),
  p('The Moon’s birth star and its quarter.', 'జన్మ సమయంలో చంద్రుని నక్షత్రం, పాదం.'),
  p(
    'This compares only Nadi, one of eight Ashtakoota factors. Different groups receive 8 points, the same group 0. Exceptions and other factors are excluded. This cannot measure relationship success. Use details only with consent.',
    'అష్టకూటాల్లో నాడిని మాత్రమే పోలుస్తాం. వేర్వేరు నాడులకు 8, ఒకే నాడికి 0 గుణాలు. మినహాయింపులు, ఇతర కూటాలు ఇందులో లేవు. బంధం విజయాన్ని దీంతో కొలవలేం. అనుమతితోనే వివరాలు వాడండి.',
  ),
  p(
    'All digits in your birth date are added repeatedly to one digit, including master numbers.',
    'జన్మ తేదీలోని అంకెలన్నీ ఒకే అంకె వచ్చేవరకు కలుపుతాం. ప్రత్యేక సంఖ్యలకు మినహాయింపు లేదు.',
  ),
  p(
    'The tropical Sun sign differs from the Vedic Moon sign.',
    'పాశ్చాత్య సాయన సూర్య రాశి, వైదిక చంద్ర రాశి వేర్వేరు.',
  ),
]
function Calculator({ l, id }: Props & { id: number }) {
  const [rows, set] = useState<string[][]>(),
    [error, fail] = useState('')
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    try {
      set(results(new FormData(e.currentTarget), id, l))
      fail('')
    } catch {
      fail(l === 'en' ? 'Check that the birth time is in the past.' : 'జన్మ సమయం గతంలో ఉండాలి.')
    }
  }
  return (
    <form
      className="paper"
      onInvalid={(e) => {
        e.preventDefault()
        fail(
          l === 'en'
            ? 'Complete all birth details. Use a date from 1950 through today and valid Indian coordinates.'
            : 'జన్మ వివరాలన్నీ ఇవ్వండి. 1950 నుంచి నేటి వరకు తేదీ, భారతదేశంలో సరైన అక్షాంశం, రేఖాంశం ఎంచుకోండి.',
        )
        e.currentTarget.querySelector<HTMLElement>(':invalid:not(fieldset)')?.focus()
      }}
      onSubmit={submit}
      onChange={() => {
        set(undefined)
        fail('')
      }}
    >
      <h2>{tools[id][l]}</h2>
      <p>{hints[id][l]}</p>
      {id === 3 ? (
        <>
          {[1, 2].map((n) => (
            <fieldset key={n}>
              <legend>
                {l === 'en' ? 'Person ' : 'వ్యక్తి '}
                {n}
              </legend>
              <Birth l={l} />
            </fieldset>
          ))}
        </>
      ) : (
        <Birth l={l} num={id === 4} />
      )}
      <button className="btn">{l === 'en' ? 'Calculate' : 'లెక్కించండి'}</button>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {rows && (
        <>
          <Values rows={rows} />
          {id === 0 && (
            <div className="chart">
              {[11, 0, 1, 2, 10, 3, 9, 4, 8, 7, 6, 5].map((n, i) => (
                <div key={n} style={{ gridColumn: [1, 2, 3, 4, 1, 4, 1, 4, 1, 2, 3, 4][i] }}>
                  <small>{signs[n][l]}</small>
                  {rows
                    .slice(2)
                    .map(([name, v]) =>
                      v.startsWith(signs[n][l] + ' ') ? <strong key={name}>{name}</strong> : null,
                    )}
                </div>
              ))}
              <b>{tools[0][l]}</b>
            </div>
          )}
        </>
      )}
      {id !== 4 && (
        <p>
          <small>
            {l === 'en'
              ? 'Approximate positions using Astronomy Engine, city centres and IST since 1950. Vedic results use an approximate Lahiri offset. Near boundaries, confirm the time and position with a practitioner.'
              : '1950 నుంచి భారత కాలమానం, నగర కేంద్రాల ఆధారంగా సుమారు గ్రహ స్థానాలు. వైదిక గణనలకు లాహిరి అయనాంశం ఉపయోగించాం. సరిహద్దుల్లో సమయం, స్థానం నిపుణులతో సరిచూసుకోండి.'}
          </small>
        </p>
      )}
    </form>
  )
}
export function Tools({ l }: Props) {
  const [id, set] = useState(0)
  useEffect(() => {
    function read() {
      set(Math.max(0, toolIds.indexOf(location.hash.slice(1))))
    }
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [])
  return (
    <>
      <div className="pills">
        {tools.map((t, i) => (
          <button
            aria-pressed={id === i}
            key={i}
            onClick={() => {
              set(i)
              history.replaceState(null, '', '#' + toolIds[i])
            }}
          >
            {t[l]}
          </button>
        ))}
      </div>
      {id === 6 ? <Calendar l={l} only /> : <Calculator l={l} key={id} id={id} />}
      <Link className="textlink" href={'/' + l + '/privacy'}>
        {pages.privacy[l]} →
      </Link>
    </>
  )
}
