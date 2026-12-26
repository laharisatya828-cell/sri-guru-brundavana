import type { Metadata } from 'next'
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
export const paths = [...routes, ...services.map((s) => 'services/' + s.slug)]
export const url = (path: string) => base + siteRoot + (path ? '/' + path : '')
const summaries = {
  ...pages,
  '': ui.intro,
  about: ui.about,
  services: p(
    'Explore in-person Vedic astrology, Kundali matching and Vastu consultations in Hyderabad. Choose a topic to learn what to bring.',
    'Hyderabad lo jathakam, pelli ponthana, Vastu gurinchi neruga maatlaadandi. Mee seva enchukoni em theesukuraavaalo choodandi.',
  ),
  horoscope: p(
    'Select your zodiac sign to explore its traditional qualities and find a question to reflect on today, this week or this month.',
    'Mee rashi enchukoni lakshanaalu, roju, vaaram, nela kosam soochanalu choodandi. Ivi oka date ki sambandhinchina phalithaalu kaavu.',
  ),
  panchangam: p(
    'Choose a day to see sunrise, sunset, Tithi and Nakshatra for Hyderabad. The calendar covers today and the next six days.',
    'Ee roju nunchi 7 rojula Hyderabad Panchangam choodandi. Thithi, nakshathram, sooryodayam, sooryaasthamayam kosam roju enchukondi.',
  ),
  gallery: p(
    'Explore visual motifs of Vedic astrology and spiritual traditions.',
    'Veda Jyothishyam, aadhyaathmika sampradaayaala chitraalu choodandi.',
  ),
  book: p(
    'Request an in-person consultation in Miyapur, Hyderabad. Choose Telugu or English for your appointment.',
    'Hyderabad lo Telugu leda English lo neruga consultation kosam appointment adagandi.',
  ),
  contact: p(
    'Call or message Pandith Srikanth Siddhanti on WhatsApp to ask a question or arrange a visit.',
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
    { name: pages[''][l], url: url('') },
    ...(s ? [{ name: pages[key][l], url: url(key) }] : []),
    ...(path ? [{ name: title, url: url(path) }] : []),
  ]
  return { title, description, s, crumbs }
}
export function metadata(path: string, l: Lang): Metadata {
  const d = details(path, l),
    canonical = url(path),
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
      url: url('about'),
    },
    url: url(''),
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
