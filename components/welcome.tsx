'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { business, type Lang } from '@/lib/business'
import { PitamMark, Divider } from './brand'

const durationMs = 2400

export function Welcome({ l }: { l: Lang }) {
  const audio = useRef<HTMLAudioElement>(null)
  const [open, setOpen] = useState(true)
  const [ready, setReady] = useState(false)
  const [sound, setSound] = useState<'idle' | 'blocked' | 'playing'>('idle')
  const playLabel = l === 'en' ? 'Tap for sound' : 'శబ్దం కోసం నొక్కండి'
  const stopLabel = l === 'en' ? 'Stop welcome audio' : 'స్వాగత సందేశాన్ని ఆపండి'

  useEffect(() => {
    const voice = audio.current!
    let active = true
    let started = false
    let stopped = false
    let timer: number | undefined

    function clearRetry() {
      document.removeEventListener('click', retry, true)
      document.removeEventListener('touchend', retry, true)
      document.removeEventListener('keydown', retry, true)
    }
    function stop() {
      stopped = true
      clearRetry()
      voice.pause()
      if (active) setSound('idle')
    }
    function play() {
      void voice.play().catch((error) => {
        if (!active || stopped || voice.error) return
        if (error.name !== 'NotAllowedError' && error.name !== 'AbortError') return
        setSound('blocked')
        // Browsers that require a gesture must receive play() inside that gesture.
        document.addEventListener('click', retry, true)
        document.addEventListener('touchend', retry, { capture: true, passive: true })
        document.addEventListener('keydown', retry, true)
      })
    }
    function retry(event: Event) {
      if (!event.isTrusted || document.hidden) return
      if (event.target instanceof Element && event.target.closest('.startGreeting')) return
      if (event.target instanceof Element && event.target.closest('video, .soundControl')) {
        stop()
        return
      }
      clearRetry()
      play()
    }
    function closeSplash() {
      window.clearTimeout(timer)
      setOpen(false)
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') closeSplash()
    }
    function start() {
      if (!active || started || document.hidden) return
      started = true
      setReady(true)
      timer = window.setTimeout(() => setOpen(false), durationMs)
      play()
    }
    function visibility() {
      if (document.hidden && !voice.paused) stop()
      else if (!document.hidden) start()
    }
    // Cancel the first scheduled frame when React replays effects in development.
    const frame = window.requestAnimationFrame(start)
    voice.addEventListener('play', clearRetry)
    document.addEventListener('visibilitychange', visibility)
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('pitam:interview', stop)
    return () => {
      active = false
      window.cancelAnimationFrame(frame)
      voice.removeEventListener('play', clearRetry)
      stop()
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', visibility)
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('pitam:interview', stop)
    }
  }, [])

  function enableSound() {
    void audio.current?.play().catch(() => {
      // Leave the sound button available if the browser still requires permission.
    })
  }

  return (
    <>
      <audio
        ref={audio}
        preload="auto"
        onPlay={() => {
          window.dispatchEvent(new Event('pitam:voice'))
          setSound('playing')
        }}
        onPause={() => setSound('idle')}
        onEnded={() => setSound('idle')}
        onError={() => setSound('idle')}
      >
        <source src="/audio/welcome.ogg" type='audio/ogg; codecs="opus"' />
        <source src="/audio/welcome.mp3" type="audio/mpeg" />
      </audio>
      {sound !== 'idle' && (
        <button
          key={sound}
          className={'greetingControl' + (sound === 'blocked' ? ' startGreeting' : ' stopGreeting')}
          type="button"
          onClick={sound === 'blocked' ? enableSound : () => audio.current?.pause()}
          aria-label={sound === 'blocked' ? playLabel : stopLabel}
          title={sound === 'blocked' ? playLabel : stopLabel}
        >
          {sound === 'blocked' ? (
            <Volume2 size={20} aria-hidden />
          ) : (
            <VolumeX size={20} aria-hidden />
          )}
        </button>
      )}
      <dialog
        open={open}
        aria-modal={open || undefined}
        data-ready={ready || undefined}
        className="welcome"
        aria-label={business.name[l]}
        style={{ '--welcome-duration': `${durationMs}ms` } as CSSProperties}
      >
        <div className="welcomeLamps" aria-hidden="true" />
        <div className="welcomeSeal">
          <span className="welcomeRays" aria-hidden="true" />
          <PitamMark />
        </div>
        <div className="welcomeName">{business.shortName[l]}</div>
        <div className="welcomeSubtitle">{business.subtitle[l]}</div>
        <Divider />
        {sound === 'blocked' && (
          <button className="startGreeting" type="button" onClick={enableSound}>
            <Volume2 size={19} aria-hidden />
            {playLabel}
          </button>
        )}
      </dialog>
    </>
  )
}
