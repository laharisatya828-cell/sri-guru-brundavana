'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  signs,
  elements,
  qualities,
  profiles,
  reflections,
  weekly,
  monthly,
  periods,
  practice,
} from '@/content/signs'
import { siteRoot, business, type Lang } from '@/lib/business'
import Image from 'next/image'
const symbol = (i: number) => (
  <Image
    className="symbol"
    alt=""
    width={170}
    height={170}
    unoptimized
    src={'/art/sign-' + i + '.webp'}
  />
)
export function Signs({ l, full = false }: { l: Lang; full?: boolean }) {
  const [sign, select] = useState(0),
    [period, set] = useState(0)
  useEffect(() => {
    if (!full) return
    function read() {
      const id = signs.findIndex((s) => s.en.toLowerCase() === location.hash.slice(1))
      if (id >= 0) select(id)
    }
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [full])
  return (
    <>
      <div className="signs">
        {signs.map((name, i) => {
          const hash = '#' + name.en.toLowerCase()
          return full ? (
            <button
              aria-pressed={i === sign}
              key={i}
              onClick={() => {
                select(i)
                history.replaceState(null, '', hash)
                document.getElementById('reading')?.scrollIntoView({ block: 'nearest' })
              }}
            >
              {symbol(i)}
              {name[l]}
            </button>
          ) : (
            <Link key={i} href={siteRoot + '/horoscope' + hash}>
              {symbol(i)}
              {name[l]}
            </Link>
          )
        })}
      </div>
      {full && (
        <section id="reading" className="paper mt-8" aria-live="polite">
          <h2>{signs[sign][l]}</h2>
          <div className="eyebrow">
            {elements[sign % 4][l]} · {qualities[sign % 3][l]}
          </div>
          <p>{profiles[sign][l]}</p>
          <div className="pills">
            {periods.map((a, i) => (
              <button key={i} aria-pressed={period === i} onClick={() => set(i)}>
                {a[l]}
              </button>
            ))}
          </div>
          <h3>{[reflections, weekly, monthly][period][sign][l]}</h3>
          <p>{practice[period][l]}</p>
          <small>
            {l === 'en'
              ? 'These questions are for personal reflection and apply to any date. Prepared by '
              : 'Ivi aalochinchadaaniki konni soochanalu maatrame. Ivvala phalithaalu kaavu. Moolam ·'}
            {business.name[l]}
          </small>
        </section>
      )}
    </>
  )
}
