'use client'

import { useLayoutEffect, useRef } from 'react'
import { business, type Lang } from '@/lib/business'
import { PitamMark, Divider } from './brand'

const durationMs = 2000

export function Welcome({ l }: { l: Lang }) {
  const ref = useRef<HTMLDialogElement>(null)
  const firstView = useRef<boolean | null>(null)
  useLayoutEffect(() => {
    const panel = ref.current
    if (
      !panel ||
      !panel.showModal ||
      window.location.hash ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    try {
      firstView.current ??= !sessionStorage.getItem('pitam-welcome')
      if (!firstView.current) return
      sessionStorage.setItem('pitam-welcome', 'seen')
    } catch {
      // Skip the intro if this browser cannot remember dismissal.
      return
    }
    panel.style.setProperty('--welcome-duration', durationMs + 'ms')
    panel.showModal()
    const timer = window.setTimeout(() => panel.close(), durationMs)
    return () => {
      window.clearTimeout(timer)
      panel.close()
    }
  }, [])
  return (
    <dialog ref={ref} className="welcome" aria-label={business.name[l]}>
      <div className="welcomeLamps" aria-hidden="true" />
      <div className="welcomeSeal">
        <span className="welcomeRays" aria-hidden="true" />
        <PitamMark />
      </div>
      <div className="welcomeName">{business.shortName[l]}</div>
      <div className="welcomeSubtitle">{business.subtitle[l]}</div>
      <Divider />
    </dialog>
  )
}
