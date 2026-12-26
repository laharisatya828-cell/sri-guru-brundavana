import {
  AstroTime,
  Body,
  Ecliptic,
  GeoVector,
  e_tilt,
  SiderealTime,
  Observer,
  SearchRiseSet,
} from 'astronomy-engine'
const wrap = (n: number) => ((n % 360) + 360) % 360
const rad = Math.PI / 180
export const rashi = (n: number) => Math.floor(wrap(n) / 30)
export const star = (n: number) => Math.floor((wrap(n) * 27) / 360)
export function chart(date: Date, lat: number, lng: number) {
  const time = new AstroTime(date),
    t = time.tt / 36525,
    tilt = e_tilt(time)
  const ayanamsa = 23.857092 + 1.396887 * t + 0.000307 * t * t + tilt.dpsi / 3600
  const theta = (SiderealTime(time) * 15 + lng) * rad,
    eps = tilt.tobl * rad
  const asc =
    Math.atan2(
      Math.cos(theta),
      -Math.sin(theta) * Math.cos(eps) - Math.tan(lat * rad) * Math.sin(eps),
    ) / rad
  const [sun, moon, ...rest] = [
    Body.Sun,
    Body.Moon,
    Body.Mars,
    Body.Mercury,
    Body.Jupiter,
    Body.Venus,
    Body.Saturn,
  ].map((b) => Ecliptic(GeoVector(b, time, true)).elon)
  const node = 125.0445479 - 1934.1362891 * t + 0.0020754 * t * t + tilt.dpsi / 3600
  const positions = [sun, moon, ...rest, node, node + 180, asc].map((a) => wrap(a - ayanamsa))
  return {
    positions,
    western: rashi(sun),
    moonSign: rashi(positions[1]),
    star: star(positions[1]),
    pada: (Math.floor((positions[1] * 108) / 360) % 4) + 1,
  }
}
export function panchangam(day: string) {
  const midnight = new Date(day + 'T00:00:00+05:30'),
    observer = new Observer(17.385, 78.4867, 0)
  const sunrise = SearchRiseSet(Body.Sun, observer, 1, midnight, 1)?.date,
    sunset = SearchRiseSet(Body.Sun, observer, -1, midnight, 1)?.date
  if (!sunrise || !sunset) throw Error('Horizon')
  const {
    positions: [sun, moon],
  } = chart(sunrise, observer.latitude, observer.longitude)
  const elongation = wrap(moon - sun),
    half = Math.floor(elongation / 6)
  const segment = (order: number[]) => {
    const index = order[sunrise.getUTCDay()] - 1
    return [index, index + 1].map((n) => new Date(+sunrise + ((+sunset - +sunrise) * n) / 8))
  }
  return {
    sunrise,
    sunset,
    tithi: Math.floor(elongation / 12),
    star: star(moon),
    yoga: star(sun + moon),
    karana: half === 0 ? 10 : half >= 57 ? half - 50 : (half - 1) % 7,
    rahu: segment([8, 2, 7, 5, 6, 4, 3]),
    yama: segment([5, 4, 3, 2, 1, 7, 6]),
    gulika: segment([7, 6, 5, 4, 3, 2, 1]),
  }
}
