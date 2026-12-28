import type { Metadata } from 'next'
import { spiritual, spiritualTitle } from '@/content/home'
import { services } from '@/content/services'
import { pages, titles, routes, ui, type Route } from '@/content/ui'
import { business, siteRoot, pair as p, type Lang } from './business'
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
  ...spiritual.map((s) => 'spiritual/' + s.slug),
]
export const url = (path: string, l: Lang) => base + siteRoot(l) + (path ? '/' + path : '')
const summaries = {
  ...pages,
  '': ui.intro,
  about: ui.about,
  services: p(
    'Explore in-person Vedic astrology, Kundali matching and Vastu consultations in Hyderabad. Choose a topic to learn what to bring.',
    'జాతకం, వివాహ పొంతన, వాస్తు తదితర సేవల గురించి తెలుసుకోండి. సంప్రదింపుకు అవసరమైన వివరాలు చూడండి.',
  ),
  horoscope: p(
    'Select your zodiac sign to explore its traditional qualities and find a question to reflect on today, this week or this month.',
    'మీ రాశిని ఎంచుకొని దాని లక్షణాలు, రోజు, వారం, నెల కోసం ఆలోచించదగిన ప్రశ్నలు చూడండి.',
  ),
  panchangam: p(
    'Choose a day to see sunrise, sunset, Tithi and Nakshatra for Hyderabad. The calendar covers today and the next six days.',
    'ఈ రోజు నుంచి ఏడు రోజుల హైదరాబాద్ పంచాంగం చూడండి. తిథి, నక్షత్రం, సూర్యోదయం, సూర్యాస్తమయం తెలుసుకోండి.',
  ),
  gallery: p(
    'Explore visual motifs of Vedic astrology and spiritual traditions.',
    'వేద జ్యోతిష్యం, ఆధ్యాత్మిక సంప్రదాయాల చిత్రాలు చూడండి.',
  ),
  book: p(
    'Request an in-person consultation in Miyapur, Hyderabad.',
    'హైదరాబాద్‌లో ప్రత్యక్ష సంప్రదింపుకు సమయం కోరండి.',
  ),
  contact: p(
    'Call or message Pandith Srikanth Siddhanti on WhatsApp to ask a question or arrange a visit.',
    'పండిట్ శ్రీకాంత్ సిద్ధాంతి గారిని ఫోన్ లేదా వాట్సాప్ ద్వారా సంప్రదించండి.',
  ),
  privacy: legal.privacy[0][1],
  terms: legal.terms[1][1],
}
export function details(path: string, l: Lang) {
  const key = path.split('/')[0] as Route
  const s = services.find((v) => 'services/' + v.slug === path)
  const ritual = spiritual.find((item) => 'spiritual/' + item.slug === path)
  const title = (ritual?.title ?? s?.name ?? titles[key])?.[l]
  const description = (ritual?.intro ?? s?.summary ?? summaries[key])?.[l]
  const crumbs = [
    { name: pages[''][l], url: url('', l) },
    ...(s ? [{ name: pages[key][l], url: url(key, l) }] : []),
    ...(ritual ? [{ name: spiritualTitle[l], url: url('', l) + '#spiritual' }] : []),
    ...(path ? [{ name: title, url: url(path, l) }] : []),
  ]
  return { title, description, s, ritual, crumbs }
}
export function metadata(path: string, l: Lang): Metadata {
  const d = details(path, l),
    canonical = url(path, l),
    title = d.title + (d.s ? ' · ' + business.city[l] : '') + ' | ' + business.name[l],
    description = d.description
  const images = [base + (d.ritual?.image ?? '/art/social.webp')]
  return {
    title,
    description,
    metadataBase: new URL(base),
    alternates: {
      canonical,
      languages: {
        'en-IN': url(path, 'en'),
        'te-IN': url(path, 'te'),
        'x-default': url(path, 'en'),
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: business.name[l],
      type: 'website',
      locale: l + '_IN',
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
    icons: { icon: '/icon.svg' },
  }
}
export function schema(path: string, l: Lang) {
  const { title, description, crumbs, s, ritual } = details(path, l)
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
      url: url('about', l),
    },
    url: url('', l),
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.street[l],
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
      ...(s || ritual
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
