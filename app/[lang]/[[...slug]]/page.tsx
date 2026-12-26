import Link from 'next/link'
import { Fragment } from 'react'
import { notFound } from 'next/navigation'
import { paths, details, metadata, schema } from '@/lib/seo'
import { legal } from '@/content/info'
import { services } from '@/content/services'
import type { Lang } from '@/lib/business'
import {
  About,
  Faq,
  Cards,
  ServicePage,
  Gallery,
  Details,
  CTA,
  Testimonials,
} from '@/components/common'
import { Home } from '@/components/home'
import { Signs } from '@/components/signs'
import { Journal } from '@/components/journal'
import { Calendar, Tools, EnquiryForm } from '@/components/interactive'
type Params = { params: Promise<{ lang: Lang; slug?: string[] }> }
export function generateStaticParams() {
  return paths.map((path) => ({ slug: path ? path.split('/') : [] }))
}
async function parse({ params }: Params) {
  const { lang: l, slug } = await params
  const path = slug?.join('/') ?? ''
  if (!paths.includes(path) || !['en', 'te'].includes(l)) notFound()
  return { l, path }
}
export async function generateMetadata(props: Params) {
  const { path, l } = await parse(props)
  return metadata(path, l)
}
export default async function Page(props: Params) {
  const { path, l } = await parse(props)
  const { s, a, title, description, crumbs } = details(path, l)
  const info = legal[path as keyof typeof legal]
  const options = services.map((s) => s.name[l])
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema(path, l)).replace(/</g, '\\u003c'),
        }}
      />
      {path ? (
        <div className="mast">
          <div className="wrap">
            <div className="crumbs">
              {crumbs.map((c, i) => (
                <Fragment key={c.url}>
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {i === crumbs.length - 1 ? (
                    <span>{c.name}</span>
                  ) : (
                    <Link href={new URL(c.url).pathname}>{c.name}</Link>
                  )}
                </Fragment>
              ))}
            </div>
            <h1>{title}</h1>
            {!info && <p>{description}</p>}
          </div>
        </div>
      ) : (
        <Home l={l} />
      )}
      {path === 'about' && (
        <>
          <About l={l} full />
          <Testimonials />
          <Faq l={l} />
        </>
      )}
      {path === 'services' && (
        <div className="wrap blockpad">
          <Cards l={l} />
        </div>
      )}
      {s && <ServicePage s={s} l={l} />}
      {path === 'gallery' && <Gallery l={l} />}
      {path === 'horoscope' && (
        <div className="wrap blockpad">
          <Signs l={l} full />
        </div>
      )}
      {path === 'panchangam' && (
        <div className="wrap narrow blockpad">
          <Calendar l={l} />
        </div>
      )}
      {path === 'tools' && (
        <div className="wrap narrow blockpad">
          <Tools l={l} />
        </div>
      )}
      {(path === 'blog' || a) && <Journal l={l} a={a} />}
      {path === 'book' && (
        <div className="wrap narrow blockpad">
          <EnquiryForm l={l} options={options} slugs={services.map((s) => s.slug)} />
        </div>
      )}
      {path === 'contact' && (
        <div className="wrap split blockpad">
          <Details l={l} />
          <EnquiryForm l={l} options={options} slugs={services.map((s) => s.slug)} />
        </div>
      )}
      {info && (
        <div className="wrap narrow blockpad prose">
          {info.map(([h, t]) => (
            <section key={h.en}>
              <h2>{h[l]}</h2>
              <p>{t[l]}</p>
            </section>
          ))}
        </div>
      )}
      {!['contact', 'book'].includes(path) && <CTA l={l} />}
    </>
  )
}
