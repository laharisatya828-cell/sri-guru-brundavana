'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Phone, Play, X } from 'lucide-react'
import { spiritual, type Detail } from '@/content/home'
import { enquiry, phone, type Lang } from '@/lib/business'
import { WA } from './brand'

function DetailsDialog({ item, dismiss, l }: { l: Lang; item: Detail; dismiss: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = ref.current!
    const opener = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [])
  function close() {
    const dialog = ref.current!
    if (dialog.classList.contains('leaving')) return
    dialog.classList.add('leaving')
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) dismiss()
    else window.setTimeout(dismiss, 160)
  }
  return (
    <dialog
      ref={ref}
      className="consultDialog fullArt"
      aria-labelledby="detail-title"
      aria-describedby="detail-intro"
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <div className="dialogShell">
        <button
          className="dismissDetail"
          type="button"
          aria-label={l === 'en' ? 'Close details' : 'మూసివేయండి'}
          onClick={close}
        >
          <X />
        </button>
        <div className="dialogScroll" tabIndex={0} role="region" aria-label={item.title[l]}>
          <div className="detailPicture">
            <Image
              src={item.image}
              alt={item.alt[l]}
              fill
              sizes="(max-width: 760px) 95vw, 840px"

              loading="eager"
            />
          </div>
          <div className="detailText">
            <h2 id="detail-title">{item.title[l]}</h2>
            <p id="detail-intro">{item.intro[l]}</p>
          </div>
        </div>
        <div className="detailActions">
          <a className="btn" href={enquiry(l, item.title[l])}>
            <WA />
            {l === 'en' ? 'WhatsApp Enquiry' : 'వాట్సాప్‌లో అడగండి'}
          </a>
          <a className="btn secondary" href={phone}>
            <Phone size={17} />
            {l === 'en' ? 'Call Now' : 'ఫోన్ చేయండి'}
          </a>
        </div>
      </div>
    </dialog>
  )
}

export function SpiritualGallery({ l }: { l: Lang }) {
  const [selected, select] = useState<Detail>()
  const [paused, setPaused] = useState(false)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const rail = useRef<HTMLDivElement>(null)
  const resumeAfter = useRef(0)
  const touching = useRef(false)
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setPaused(reduced.matches)
    update()
    reduced.addEventListener('change', update)
    return () => reduced.removeEventListener('change', update)
  }, [])
  useEffect(() => {
    const track = rail.current!
    if (paused || hover || focus || selected) return
    let id = 0,
      last = 0,
      offset = track.scrollLeft
    function step(now: number) {
      const width = track.scrollWidth / 2
      if (!touching.current && now > resumeAfter.current && !document.hidden) {
        if (Math.abs(track.scrollLeft - offset) > 1) offset = track.scrollLeft
        offset = (offset + Math.min(now - last, 48) * 0.028) % width
        track.scrollLeft = offset
      } else offset = track.scrollLeft
      last = now
      id = requestAnimationFrame(step)
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(id)
      if (entry.isIntersecting) id = requestAnimationFrame(step)
    })
    observer.observe(track)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(id)
    }
  }, [paused, hover, focus, selected])
  function move(direction: number) {
    const track = rail.current!
    const width = track.scrollWidth / 2
    const step = width / spiritual.length
    const target = track.scrollLeft + direction * step
    if (target < 0) track.scrollLeft += width
    if (target >= track.scrollWidth - track.clientWidth) track.scrollLeft -= width
    track.scrollBy({
      left: direction * step,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
    resumeAfter.current = performance.now() + 1800
  }
  return (
    <section className="spiritualBand" aria-labelledby="spiritual-title">
      <div className="wrap">
        <div className="spiritualHead">
          <h2 id="spiritual-title">
            {l === 'en' ? 'Spiritual Services & Guidance' : 'దైవిక సేవలు మరియు ఆధ్యాత్మిక మార్గదర్శనం'}
          </h2>
          <div className="railTools">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label={l === 'en' ? 'Previous image' : 'మునుపటి చిత్రం'}
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              onClick={() => setPaused(!paused)}
              aria-label={
                l === 'te'
                  ? paused
                    ? 'కొనసాగించండి'
                    : 'ఆపండి'
                  : paused
                    ? 'Resume scrolling'
                    : 'Pause scrolling'
              }
            >
              {paused ? <Play size={18} /> : <Pause size={18} />}
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label={l === 'en' ? 'Next image' : 'తదుపరి చిత్రం'}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
        <div
          ref={rail}
          className="spiritualRail"
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') setHover(true)
          }}
          onPointerLeave={() => setHover(false)}
          onFocus={() => setFocus(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false)
          }}
          onTouchStart={() => {
            touching.current = true
          }}
          onTouchEnd={() => {
            touching.current = false
            resumeAfter.current = performance.now() + 2300
          }}
          onTouchCancel={() => {
            touching.current = false
          }}
          onWheel={() => {
            resumeAfter.current = performance.now() + 1800
          }}
        >
          {[0, 1].map((copy) => (
            <div key={copy} className="spiritualSet" aria-hidden={copy === 1 || undefined}>
              {spiritual.map((item) => (
                <button
                  type="button"
                  key={item.image}
                  tabIndex={copy ? -1 : 0}
                  aria-haspopup="dialog"
                  onClick={() => select(item)}
                >
                  <span className="spiritualImage">
                    <Image
                      src={item.image}
                      alt={item.alt[l]}
                      fill
                      sizes="(max-width: 550px) 70vw, 300px"
                    />
                  </span>
                  <span>
                    {item.title[l]}
                    <ArrowUpRight size={18} />
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      {selected && <DetailsDialog l={l} item={selected} dismiss={() => select(undefined)} />}
    </section>
  )
}
