'use client'

import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import type { Lang } from '@/lib/business'

export function VideoPlayer({ l, title }: { l: Lang; title: string }) {
  const player = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)

  useEffect(() => {
    const video = player.current
    if (!video || !('IntersectionObserver' in window)) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let pausedByViewer = false
    const pause = () => {
      if (!video.paused) {
        video.pause()
        video.muted = true
      }
    }
    const play = () => {
      if (video.ended || pausedByViewer || reduced.matches || document.hidden || !video.paused)
        return
      video.muted = true
      // Native controls remain available when the browser blocks automatic playback.
      void video.play().catch(() => {})
    }
    const onPause = () => {
      if (visible && !document.hidden && !video.ended) pausedByViewer = true
    }
    const onPlay = () => {
      pausedByViewer = false
    }
    const visibility = () => {
      if (document.hidden) pause()
      else if (visible) play()
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.5 && !visible) {
          visible = true
          play()
        } else if (entry.intersectionRatio < 0.1) {
          visible = false
          pause()
        }
      },
      { threshold: [0, 0.1, 0.5] },
    )
    observer.observe(video)
    video.addEventListener('pause', onPause)
    video.addEventListener('play', onPlay)
    document.addEventListener('visibilitychange', visibility)
    return () => {
      observer.disconnect()
      video.removeEventListener('pause', onPause)
      video.removeEventListener('play', onPlay)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [])

  function toggleSound() {
    const video = player.current
    if (!video) return
    if (video.volume === 0) video.volume = 1
    video.muted = !muted
    if (muted && video.paused) void video.play().catch(() => {})
  }

  return (
    <div className="videoPlayer">
      <video
        ref={player}
        muted
        onVolumeChange={(e) => setMuted(e.currentTarget.muted || e.currentTarget.volume === 0)}
        controls
        playsInline
        preload="none"
        width={720}
        height={1280}
        aria-label={title}
        poster="/videos/jyothishya.webp"
        src="/videos/jyothishya.mp4"
      >
        <track kind="captions" srcLang="te" label="తెలుగు" src="/videos/jyothishya.te.vtt" />
        <track
          kind="captions"
          srcLang="en"
          label="English"
          src="/videos/jyothishya.en.vtt"
          default={l === 'en'}
        />
        <a href="/videos/jyothishya.mp4">{l === 'en' ? 'Open the video' : 'వీడియో చూడండి'}</a>
      </video>
      <button type="button" className="soundControl" onClick={toggleSound}>
        {muted ? <VolumeX aria-hidden size={19} /> : <Volume2 aria-hidden size={19} />}
        {l === 'en' ? (muted ? 'Unmute' : 'Mute') : muted ? 'శబ్దం ఆన్ చేయండి' : 'శబ్దం ఆఫ్ చేయండి'}
      </button>
    </div>
  )
}
