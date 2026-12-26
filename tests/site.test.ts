import test from 'node:test'
import assert from 'node:assert/strict'
import { chart, panchangam, nadiScore, numerology } from '@/lib/astro'
import { enquirySchema, whatsappURL } from '@/lib/enquiry'
import { phone, whatsapp, business, enquiry } from '@/lib/business'
import { services } from '@/content/services'
import { metadata, paths } from '@/lib/seo'
import { articles } from '@/content/articles'
test('Swiss Ephemeris 2.10 Lahiri geocentric positions, mean node and Ascendant in Hyderabad', () => {
  for (const [date, values] of [
    [
      '2000-01-01T12:00Z',
      [
        256.5157, 199.4706, 304.1101, 248.0361, 1.3998, 217.7126, 16.5424, 101.1874, 281.1874,
        72.2904,
      ],
    ],
    [
      '2024-04-08T18:00Z',
      [
        355.1916, 354.988, 318.8455, 0.6125, 24.848, 340.2326, 320.2591, 351.4531, 171.4531,
        244.1293,
      ],
    ],
    [
      '1985-10-25T06:00Z',
      [
        188.1139, 329.8677, 154.8479, 207.7325, 284.2482, 167.1512, 213.6998, 15.7523, 195.7523,
        259.6977,
      ],
    ],
  ] as const) {
    const c = chart(new Date(date), 17.385, 78.4867)
    values.forEach((v, i) => assert(Math.abs(v - c.positions[i]) < 0.02, date + ' ' + i))
  }
  const c = chart(new Date('2000-01-01T12:00Z'), 17.385, 78.4867)
  assert.deepEqual([c.western, c.moonSign, c.star, c.pada], [9, 6, 14, 4])
})
test('Swiss Ephemeris rise/set minutes and sunrise indices', () => {
  for (const [day, rise, set, t, s, y, k] of [
    ['2025-01-14', 409.06, 1081.27, 15, 6, 0, 1],
    ['2024-03-20', 379.87, 1107.23, 10, 7, 5, 5],
    ['2025-10-20', 370.27, 1071.2, 28, 12, 26, 7],
  ] as const) {
    const d = panchangam(day),
      start = Date.parse(day + 'T00:00:00+05:30')
    assert(Math.abs((+d.sunrise - start) / 60000 - rise) < 1)
    assert(Math.abs((+d.sunset - start) / 60000 - set) < 1)
    assert.deepEqual([d.tithi, d.star, d.yoga, d.karana], [t, s, y, k])
  }
  const jan = panchangam('2025-01-14')
  assert.equal(jan.rahu[0].toISOString().slice(11, 16), '09:43')
})
test('digit reduction and Nadi groups', () => {
  assert.equal(numerology('1990-01-01'), 3)
  assert.equal(nadiScore(0, 5), 0)
  assert.equal(nadiScore(0, 2), 8)
})
test('contact endpoints, translated validation, encoding and service links', () => {
  assert.equal(phone, 'tel:+916366888444')
  assert.equal(whatsapp, 'https://wa.me/916366888444')
  for (const l of ['en', 'te'] as const) {
    const schema = enquirySchema(
      l,
      services.map((s) => s.name[l]),
    )
    const data = {
      name: l === 'en' ? 'Test User' : 'పరీక్ష పేరు',
      language: business.languages[0][l],
      service: services[0].name[l],
      phone: '9876543210',
      date: '2099-12-31',
      time: '14:15',
      message: 'A & B + C? #1 తెలుగు',
    }
    const url = new URL(whatsappURL(schema.parse(data), l))
    assert.equal(url.origin + url.pathname, whatsapp)
    for (const v of [data.name, data.phone, data.message, data.service, data.time])
      assert(url.searchParams.get('text')?.includes(v))
    for (const invalid of [
      { date: '2020-01-01' },
      { time: '99:30' },
      { phone: '111' },
      { name: '  ' },
      { message: '<script>' },
      { service: 'other' },
    ])
      assert(!schema.safeParse({ ...data, ...invalid }).success)
    for (const s of services)
      assert(new URL(enquiry(l, s.name[l])).searchParams.get('text')?.includes(s.name[l]))
  }
})
test('unique page titles and bilingual service and article records', () => {
  assert.equal(services.length, 14)
  assert.equal(articles.length, 8)
  assert.equal(
    new Set(paths.flatMap((path) => (['en', 'te'] as const).map((l) => metadata(path, l).title)))
      .size,
    paths.length * 2,
  )
})
