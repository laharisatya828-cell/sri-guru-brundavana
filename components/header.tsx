'use client'
import { useRef, useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ChevronDown, CalendarDays } from 'lucide-react'
import { Brand } from './brand'
import { pages, type Route } from '@/content/ui'
import { siteRoot, type Lang } from '@/lib/business'
const menu = ['', 'about', 'services', 'horoscope', 'panchangam', 'contact'] satisfies Route[]
type Props = { l: Lang; items: { slug: string; name: string }[] }
export default function Header({ l, items }: Props) {
  const path = usePathname()
  return <Navigation key={path} l={l} items={items} />
}
function Navigation({ l, items }: Props) {
  const path = usePathname()
  const [open, setOpen] = useState(false),
    modal = useRef<HTMLDialogElement>(null),
    head = useRef<HTMLElement>(null),
    trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const scroll = () => head.current?.classList.toggle('scrolled', window.scrollY > 12)
    const close = (e: Event) => {
      if (!(e.target as Element)?.closest('.serviceMenu')) setOpen(false)
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    scroll()
    window.addEventListener('scroll', scroll, { passive: true })
    document.addEventListener('pointerdown', close)
    document.addEventListener('focusin', close)
    document.addEventListener('keydown', escape)
    return () => {
      window.removeEventListener('scroll', scroll)
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('focusin', close)
      document.removeEventListener('keydown', escape)
    }
  }, [open])
  const other = l === 'en' ? 'te' : 'en'
  const translated = siteRoot(other) + path.slice(3)
  const links = menu.map((k) => {
    const href = siteRoot(l) + (k ? '/' + k : '')
    return k === 'services' ? (
      <div key={k} className="serviceMenu">
        <button
          ref={trigger}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-current={path.startsWith(href) ? 'page' : undefined}
        >
          {pages[k][l]} <ChevronDown size={14} />
        </button>
        {open && (
          <div className="flyout" onClick={() => setOpen(false)}>
            <Link className="wide" href={href}>
              {l === 'en' ? 'All Services' : 'అన్ని సేవలు'} →
            </Link>
            {items.map((s) => (
              <Link key={s.slug} href={href + '/' + s.slug}>
                {s.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    ) : (
      <Link aria-current={href === path ? 'page' : undefined} key={k} href={href}>
        {pages[k][l]}
      </Link>
    )
  })
  const book = (
    <Link className="btn compact" href={siteRoot(l) + '/book'}>
      <CalendarDays size={17} />
      {pages.book[l]}
    </Link>
  )
  return (
    <header ref={head}>
      <div className="navwrap">
        <Brand l={l} />
        <nav aria-label={l === 'en' ? 'Main' : 'ప్రధాన మెనూ'}>{links}</nav>
        <div className="navActions">
          <a
            className="language"
            lang={other}
            hrefLang={other}
            href={translated}
            onClick={(e) => {
              e.currentTarget.href = translated + location.search + location.hash
            }}
          >
            {other === 'te' ? 'తెలుగు' : 'English'}
          </a>
          {book}
          <button
            className="menuButton"
            aria-label={l === 'en' ? 'Menu' : 'మెనూ'}
            onClick={() => modal.current?.showModal()}
          >
            <Menu />
          </button>
        </div>
      </div>
      <dialog
        ref={modal}
        onClick={(e) => {
          if ((e.target as Element).closest('a') || e.target === e.currentTarget)
            modal.current?.close()
        }}
      >
        <div className="drawer">
          <div className="flex justify-between items-center">
            <Brand l={l} />
            <button
              className="menuButton"
              aria-label={l === 'en' ? 'Close' : 'మూసివేయండి'}
              onClick={() => modal.current?.close()}
            >
              <X />
            </button>
          </div>
          {([...menu, 'gallery'] as Route[]).map((k) => (
            <Link key={k} href={siteRoot(l) + (k ? '/' + k : '')}>
              {pages[k][l]}
            </Link>
          ))}
          {book}
        </div>
      </dialog>
    </header>
  )
}
