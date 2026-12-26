import '../globals.css'

import Link from 'next/link'
import { MapPin, Phone } from 'lucide-react'
import Header from '@/components/header'
import { Brand, WA } from '@/components/brand'
import { business, phone, whatsapp, location, mapEmbed, mapSearch } from '@/lib/business'
import { services } from '@/content/services'
import { pages, routes, ui } from '@/content/ui'
export function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'te' }]
}
export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const l = (await params).lang === 'te' ? 'te' : 'en'
  return (
    <html lang={l}>
      <body>
        <a className="skip" href="#main">
          {l === 'en' ? 'Skip to content' : 'ప్రధాన విషయానికి వెళ్ళండి'}
        </a>
        <Header l={l} items={services.map((s) => ({ slug: s.slug, name: s.name[l] }))} />
        <main id="main">{children}</main>
        <footer className="wrap">
          <div className="footerVisit">
            <div>
              <Brand l={l} />
              <p>{business.address[l]}</p>
              <p>
                {location(l)} · <a href={phone}>{business.phone}</a> ·{' '}
                <a href={whatsapp}>{ui.wa[l]}</a>
              </p>
              <a
                className="btn secondary"
                href={mapSearch}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin aria-hidden size={18} />
                {l === 'en' ? 'Open in Google Maps' : 'గూగుల్ మ్యాప్స్‌లో చూడండి'}
              </a>
            </div>
            <iframe
              className="footerMap"
              title={
                l === 'en'
                  ? 'Map of the consultation address in Miyapur'
                  : 'మియాపూర్‌లో సంప్రదింపు చిరునామా మ్యాప్'
              }
              src={mapEmbed(l)}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <div className="footerLinks">
            {routes.slice(1).map((r) => (
              <Link href={'/' + l + '/' + r} key={r}>
                {pages[r][l]}
              </Link>
            ))}
          </div>
          <small>{ui.notice[l]}</small>
          <small>© {business.name[l]}</small>
        </footer>
        <a className="floatWa" href={whatsapp} aria-label={ui.wa[l]}>
          <WA />
        </a>
        <div className="bottom">
          <a href={phone}>
            <Phone size={20} />
            {ui.call[l]}
          </a>
          <a href={whatsapp}>
            <WA />
            {ui.wa[l]}
          </a>
        </div>
      </body>
    </html>
  )
}
