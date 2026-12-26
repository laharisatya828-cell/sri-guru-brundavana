import Link from 'next/link'
import { articles, categories, type Article } from '@/content/articles'
import { pages, ui } from '@/content/ui'
import { tools } from '@/content/calendar'
import { pair, type Pair } from '@/lib/business'
import { url } from '@/lib/seo'
import { Art, type Props } from './common'
import { Share } from './share'
const nextReading: Record<string, [string, Pair]> = {
  'vedic-astrology': ['tools#kundali', tools[0]],
  'kundali-matching': ['tools#matching', tools[3]],
  'twelve-rashis': ['horoscope', pages.horoscope],
  nakshatras: ['tools#nakshatra', tools[2]],
  muhurtham: ['services/muhurtham', pair('Muhurtham consultation', 'ముహూర్త సంప్రదింపు')],
  'vastu-basics': ['services/vastu', pair('Vastu consultation', 'వాస్తు సంప్రదింపు')],
  'reading-panchangam': ['panchangam', pages.panchangam],
  'preparing-for-consultation': ['book', pages.book],
}
function reading(a: Article, l: Props['l']) {
  const n = Math.ceil(
    [a.lead, ...a.sections.flat()]
      .map((v) => v[l])
      .join(' ')
      .split(/\s+/).length / (l === 'en' ? 180 : 105),
  )
  return categories[a.category][l] + ' · ' + n + (l === 'en' ? ' min read' : ' నిమి.')
}
function List({ l, items }: Props & { items: Article[] }) {
  return (
    <div className="cards">
      {items.map((a) => (
        <article className="card" key={a.slug}>
          <Link href={'/' + l + '/blog/' + a.slug}>
            <div className="crop">
              <Art id={a.image} l={l} />
            </div>
            <p>{reading(a, l)}</p>
            <h3>{a.title[l]}</h3>
            <p>{a.lead[l]}</p>
            <span className="textlink">{ui.read[l]} →</span>
          </Link>
        </article>
      ))}
    </div>
  )
}
export function Journal({ l, a }: Props & { a?: Article }) {
  const next = a && nextReading[a.slug]
  return a ? (
    <>
      <article className="narrow wrap blockpad prose">
        <div className="eyebrow">{reading(a, l)}</div>
        {a.sections.map(([h, t]) => (
          <section key={h.en}>
            <h2>{h[l]}</h2>
            <p>{t[l]}</p>
          </section>
        ))}
        <p>{ui.notice[l]}</p>
        {next && (
          <div>
            <Link className="btn secondary" href={'/' + l + '/' + next[0]}>
              {next[1][l]} →
            </Link>
          </div>
        )}
        <Share l={l} url={url(l, 'blog/' + a.slug)} />
      </article>
      <div className="wrap pb-16">
        <h2 className="mb-8">{l === 'en' ? 'Related articles' : 'సంబంధిత వ్యాసాలు'}</h2>
        <List
          l={l}
          items={articles
            .filter((t) => t !== a)
            .sort((x, y) => Number(y.category === a.category) - Number(x.category === a.category))
            .slice(0, 2)}
        />
      </div>
    </>
  ) : (
    <div className="wrap blockpad">
      <div className="pills">
        {categories.map((c, i) => (
          <a href={'#category' + i} key={i}>
            {c[l]}
          </a>
        ))}
      </div>
      {categories.map((c, i) => (
        <section key={i} id={'category' + i}>
          <h2 className="mt-14 mb-6">{c[l]}</h2>
          <List l={l} items={articles.filter((a) => a.category === i)} />
        </section>
      ))}
    </div>
  )
}
