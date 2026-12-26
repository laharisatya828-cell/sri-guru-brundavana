import type { Metadata } from 'next'
import { services } from '@/content/services'
import { articles } from '@/content/articles'
import { pages, titles, routes, ui, type Route } from '@/content/ui'
import { business, pair as p, type Lang } from './business'
import { legal } from '@/content/info'
export const base = new URL(
  process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL
      : 'http://localhost:3000'),
).origin
export const paths = [
  ...routes,
  ...services.map((s) => 'services/' + s.slug),
  ...articles.map((a) => 'blog/' + a.slug),
]
export const url = (l: Lang, path: string) => base + '/' + l + (path ? '/' + path : '')
export const alternates = (path: string) => ({
  'en-IN': url('en', path),
  'te-IN': url('te', path),
  'x-default': url('en', path),
})
const summaries = {
  ...pages,
  '': ui.intro,
  about: ui.about,
  services: p(
    'Explore in-person Vedic astrology, Kundali matching and Vastu consultations in Hyderabad. Choose a topic to learn what to bring.',
    'హైదరాబాద్‌లో వేద జ్యోతిష్యం, వివాహ పొంతన, వాస్తు సంప్రదింపుల గురించి తెలుసుకోండి. మీకు కావలసిన సేవను ఎంచుకోండి.',
  ),
  horoscope: p(
    'Choose a sign for its traditional qualities and daily, weekly or monthly reflections. These are undated editorial guides.',
    'రాశి ఎంచుకుని సంప్రదాయ లక్షణాలు, రోజువారీ, వారపు, నెలవారీ ఆలోచనలకు సూచనలు చూడండి. ఇవి నిర్దిష్ట తేదీకి ఫలితాలు కావు.',
  ),
  panchangam: p(
    'Explore the Hindu calendar for Hyderabad, from sunrise and sunset to Tithi and Nakshatra.',
    'సూర్యోదయం, సూర్యాస్తమయం, తిథి, నక్షత్రంతో సహా హైదరాబాద్ పంచాంగం చూడండి.',
  ),
  tools: p(
    'Calculate your birth chart, Rashi and more. Birth details stay on your device.',
    'జాతక చక్రం, రాశి తదితర వివరాలు లెక్కించండి. జన్మ వివరాలు మీ పరికరంలోనే ఉంటాయి.',
  ),
  blog: p(
    'A collection of short guides to Vedic astrology and everyday traditions.',
    'వేద జ్యోతిష్యం, రోజువారీ సంప్రదాయాలపై సంక్షిప్త వ్యాసాలు.',
  ),
  gallery: p(
    'Explore visual motifs of Vedic astrology and spiritual traditions.',
    'వేద జ్యోతిష్యం, ఆధ్యాత్మిక సంప్రదాయాలకు సంబంధించిన చిత్రాలు చూడండి.',
  ),
  book: p(
    'Request an in-person consultation in Hyderabad in Telugu or English.',
    'హైదరాబాద్‌లో తెలుగు లేదా ఆంగ్లంలో ప్రత్యక్ష సంప్రదింపులకు సమయం కోరండి.',
  ),
  contact: p(
    'Reach Pandith Srikanth Siddhanti at Sri Guru Brundavana Jyothishyapitam in Madeenaguda (Miyapur), Hyderabad by phone or WhatsApp.',
    'హైదరాబాద్, మదీనాగూడ (మియాపూర్)లోని శ్రీ గురు బృందావన జ్యోతిష్యపీఠం, పండిత్ శ్రీకాంత్ సిద్ధాంతిని ఫోన్ లేదా వాట్సాప్ ద్వారా సంప్రదించండి.',
  ),
  privacy: legal.privacy[0][1],
  terms: legal.terms[1][1],
  disclaimer: ui.notice,
}
export function details(path: string, l: Lang) {
  const key = path.split('/')[0] as Route
  const s = services.find((v) => 'services/' + v.slug === path),
    a = articles.find((v) => 'blog/' + v.slug === path)
  const title = (s?.name ?? a?.title ?? titles[key])?.[l]
  const description = (s?.summary ?? a?.lead ?? summaries[key])?.[l]
  const crumbs = [
    { name: pages[''][l], url: url(l, '') },
    ...(s || a ? [{ name: pages[key][l], url: url(l, key) }] : []),
    ...(path ? [{ name: title, url: url(l, path) }] : []),
  ]
  return { title, description, s, a, crumbs }
}
export function metadata(path: string, l: Lang): Metadata {
  const d = details(path, l),
    canonical = url(l, path),
    title = d.title + (d.s ? ' · ' + business.city[l] : '') + ' | ' + business.name[l],
    description = d.description
  const images = [base + '/art/social.webp']
  return {
    title,
    description,
    metadataBase: new URL(base),
    alternates: { canonical, languages: alternates(path) },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: business.name[l],
      type: d.a ? 'article' : 'website',
      locale: l + '_IN',
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
    icons: { icon: '/icon.svg' },
  }
}
export function schema(path: string, l: Lang) {
  const { title, description, crumbs, s, a } = details(path, l)
  const org = {
    '@type': 'LocalBusiness',
    '@id': base + '/#business',
    name: business.name[l],
    telephone: business.phone,
    image: base + '/images/siddhanti-throne.jpg',
    employee: {
      '@type': 'Person',
      name: business.astrologer[l],
      knowsLanguage: ['te', 'en'],
      url: url(l, 'about'),
    },
    url: url(l, ''),
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        'Mythrinager Venkateshwara Swami Temple Arch, Near Triveni Talent School, House No. 5-194/A, Madeenaguda (Miyapur)',
      addressLocality: business.city[l],
      addressRegion: business.region[l],
      addressCountry: 'IN',
    },
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      org,
      ...(path
        ? [
            {
              '@type': 'BreadcrumbList',
              itemListElement: crumbs.map((v, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: v.name,
                item: v.url,
              })),
            },
          ]
        : []),
      ...(a
        ? [
            {
              '@type': 'Article',
              headline: title,
              description,
              inLanguage: l + '-IN',
              image: base + '/art/' + a.image + '.webp',
              mainEntityOfPage: url(l, path),
              publisher: { '@id': org['@id'] },
            },
          ]
        : []),
      ...(s
        ? [
            {
              '@type': 'Service',
              name: title,
              description,
              provider: { '@id': org['@id'] },
              areaServed: business.city[l],
            },
          ]
        : []),
    ],
  }
}
