import '../globals.css'

import Link from 'next/link'
import { MapPin, Phone } from 'lucide-react'
import { Welcome } from '@/components/welcome'
import { AddressBar } from '@/components/address-bar'
import Header from '@/components/header'
import { Brand, WA } from '@/components/brand'
import {
  siteLanguage,
  siteRoot,
  business,
  phone,
  whatsapp,
  mapEmbed,
  mapSearch,
} from '@/lib/business'
import { services } from '@/content/services'
import { pages, routes, ui } from '@/content/ui'
export function generateStaticParams() {
  return [{ lang: 'te' }]
}
export default function Layout({ children }: { children: React.ReactNode }) {
  const l = siteLanguage
  return (
    <html lang="te-Latn-IN">
      <body>
        <a className="skip" href="#main">
          Skip to main content
        </a>
        <Welcome l={l} />
        <Header l={l} items={services.map((s) => ({ slug: s.slug, name: s.name[l] }))} />
        <main id="main">{children}</main>
        <footer className="wrap">
          <div className="footerVisit">
            <div>
              <Brand l={l} />
              <AddressBar l={l} />
              <div className="footerActions">
                <a
                  className="footerIconBtn"
                  href={phone}
                  aria-label={`${ui.call[l]} ${business.phone}`}
                  title={business.phone}
                >
                  <Phone aria-hidden size={20} />
                </a>
                <a
                  className="footerIconBtn wa"
                  href={whatsapp}
                  aria-label={ui.wa[l]}
                  title={ui.wa[l]}
                >
                  <WA />
                </a>
                <a
                  className="btn secondary"
                  href={mapSearch}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin aria-hidden size={18} />
                  View on Google Maps
                </a>
              </div>
            </div>
            <iframe
              className="footerMap"
              title="Sri Guru Brundavana Jyothishyapitam in Miyapur, Hyderabad"
              src={mapEmbed()}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <div className="footerLinks">
            {routes.slice(1).map((r) => (
              <Link href={siteRoot + '/' + r} key={r}>
                {pages[r][l]}
              </Link>
            ))}
          </div>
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
