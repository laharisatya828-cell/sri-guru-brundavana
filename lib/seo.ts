import type { Metadata } from 'next'
import { services } from '@/content/services'
import { pages, titles, routes, ui, type Route } from '@/content/ui'
import { business, pair as p, type Lang } from './business'
import { legal } from '@/content/info'
export const base = new URL(
  process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL
      : 'http://localhost:3000'),
).origin
export const paths = [...routes, ...services.map((s) => 'services/' + s.slug)]
export const url = (l: Lang, path: string) => base + '/' + l + (path ? '/' + path : '')
const summaries = {
  ...pages,
  '': ui.intro,
  about: ui.about,
  services: p(
    'Explore in-person Vedic astrology, Kundali matching and Vastu consultations in Hyderabad. Choose a topic to learn what to bring.',
    'Hyderabad lo jathakam, pelli ponthana, Vastu gurinchi neruga maatlaadandi. Mee seva enchukoni em theesukuraavaalo choodandi.',
  ),
  horoscope: p(
    'Choose a sign for its traditional qualities and daily, weekly or monthly reflections. These are undated editorial guides.',
    'Mee rashi enchukoni lakshanaalu, roju, vaaram, nela kosam soochanalu choodandi. Ivi oka date ki sambandhinchina phalithaalu kaavu.',
  ),
  panchangam: p(
    'Explore the Hindu calendar for Hyderabad, from sunrise and sunset to Tithi and Nakshatra.',
    'Ee roju nunchi 7 rojula Hyderabad Panchangam choodandi. Thithi, nakshathram, sooryodayam, sooryaasthamayam kosam roju enchukondi.',
  ),
  gallery: p(
    'Explore visual motifs of Vedic astrology and spiritual traditions.',
    'Veda Jyothishyam, aadhyaathmika sampradaayaala chitraalu choodandi.',
  ),
  book: p(
    'Request an in-person consultation in Hyderabad in Telugu or English.',
    'Hyderabad lo Telugu leda English lo neruga consultation kosam appointment adagandi.',
  ),
  contact: p(
    'Reach Pandith Srikanth Siddhanti at Sri Guru Brundavana Jyothishyapitam in Madeenaguda (Miyapur), Hyderabad by phone or WhatsApp.',
    'Appointment kosam Pandith Srikanth Siddhanti gariki call cheyandi leda WhatsApp lo message pampandi.',
  ),
  privacy: legal.privacy[0][1],
  terms: legal.terms[1][1],
}
export function details(path: string, l: Lang) {
  const key = path.split('/')[0] as Route
  const s = services.find((v) => 'services/' + v.slug === path)
  const title = (s?.name ?? titles[key])?.[l]
  const description = (s?.summary ?? summaries[key])?.[l]
  const crumbs = [
    { name: pages[''][l], url: url(l, '') },
    ...(s ? [{ name: pages[key][l], url: url(l, key) }] : []),
    ...(path ? [{ name: title, url: url(l, path) }] : []),
  ]
  return { title, description, s, crumbs }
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
    alternates: { canonical },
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
  const { title, description, crumbs, s } = details(path, l)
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
