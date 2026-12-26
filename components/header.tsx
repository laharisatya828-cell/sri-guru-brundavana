'use client'
import { useRef, useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Menu, X, Globe, ChevronDown, CalendarDays } from 'lucide-react'
import { Brand } from './brand'
import { pages, routes } from '@/content/ui'
import type { Lang } from '@/lib/business'
type Props = { l: Lang; items: { slug: string; name: string }[] }
export default function Header({ l, items }: Props) {
  const path = usePathname()
  return <Navigation key={path} l={l} items={items} />
}
function Navigation({ l, items }: Props) {
  const router = useRouter(),
    path = usePathname(),
    other = l === 'en' ? 'te' : 'en'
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
  const links = routes.slice(0, 8).map((k) => {
    const href = '/' + l + (k ? '/' + k : '')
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
  const language = (
    <Link
      className="language"
      lang={other}
      href={'/' + other + (/^\/(te|en)(\/|$)/.test(path) ? path.slice(3) : '')}
      onClick={(e) => {
        document.cookie = 'lang=' + other + '; Max-Age=31536000; Path=/; SameSite=Lax'
        if (window.location.hash) {
          e.preventDefault()
          router.push(
            '/' +
              other +
              (/^\/(te|en)(\/|$)/.test(path) ? path.slice(3) : '') +
              window.location.hash,
          )
        }
      }}
    >
      <Globe size={17} />
      {l === 'en' ? 'తెలుగు' : 'English'}
    </Link>
  )
  const book = (
    <Link className="btn compact" href={'/' + l + '/book'}>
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
          {language}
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
          {routes.slice(0, 9).map((k) => (
            <Link key={k} href={'/' + l + (k ? '/' + k : '')}>
              {pages[k][l]}
            </Link>
          ))}
          {book}
          {language}
        </div>
      </dialog>
    </header>
  )
}
