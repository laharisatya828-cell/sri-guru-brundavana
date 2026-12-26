import { HighlightName } from '@/components/highlight-name'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  ChevronRight,
  CalendarDays,
  HeartHandshake,
  BriefcaseBusiness,
  Store,
  House,
  UsersRound,
  Orbit,
} from 'lucide-react'
import { pages } from '@/content/ui'
import { siteRoot, pair as p } from '@/lib/business'

import { ConsultationFee, Halo, VedicInvocation } from './brand'
import { About, Faq, Process, SacredGuidance, SectionTitle, type Props } from './common'
import { Reveal } from './motion'
import { VideoPlayer } from './video-player'
import { DailyPanchangam } from './interactive'
import { Signs } from './signs'
const focusAreas = [
  ['relationships', p('Love & Marriage', 'Prema & Pelli'), HeartHandshake],
  ['career', p('Job & Career', 'Udyogam'), BriefcaseBusiness],
  ['business', p('Business', 'Vyaapaaram'), Store],
  ['vastu', p('Home & Vastu', 'Illu & Vastu'), House],
  ['family', p('Family Harmony', 'Kutumba Shaanti'), UsersRound],
  ['graha-dosha', p('Graha Dosha', 'Graha Dosha Nivarana'), Orbit],
] as const
const quick = [
  ['horoscope', p('Horoscope', 'Rashi Phalalu'), p('Explore your sign', 'Mee rashi choodandi')],
  [
    'panchangam',
    p('Panchangam', 'Panchangam'),
    p('View the next seven days', '7 rojula Panchangam'),
  ],
] as const
function QuickIcon({ i }: { i: number }) {
  return (
    <svg
      className="quickIcon"
      viewBox="0 0 64 64"
      stroke="currentColor"
      fill="none"
      strokeWidth="1.6"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {
        [
          <g key={0}>
            <circle cx="32" cy="32" r="14" />
            <circle cx="32" cy="32" r="11" />
            {Array.from({ length: 16 }, (_, j) => (
              <path
                transform={'rotate(' + j * 22.5 + ' 32 32)'}
                key={j}
                d={j % 2 ? 'M32 16Q29 13 32 7Q31 12 34 14Z' : 'M29 16L32 2L35 16Z'}
              />
            ))}
            <path d="M24 30q3-3 6 0l1 4h2m1-4q3-3 6 0M29 37q3 2 6 0M26 32h2m8 0h2" />
          </g>,
          <g key={1}>
            <rect x="8" y="12" width="48" height="43" rx="5" />
            <path d="M8 24h48M19 7v10M32 7v10M45 7v10M15 31h4m5 0h4m-13 8h4m5 0h4m-13 8h4m5 0h4M41 30a9 9 0 1 0 9 13Q38 45 41 30Z M48 29v8m-4-4h8" />
          </g>,
        ][i]
      }
    </svg>
  )
}
function ConsultationVideo({ l }: Props) {
  const title =
    l === 'en'
      ? 'Why do the same problems keep coming back?'
      : 'Konni samasyalu malli malli enduku vasthaayi?'
  return (
    <section className="consultationVideo wrap" aria-labelledby="video-title">
      <div className="videoCopy">
        <h2 id="video-title">{title}</h2>
        <p>
          <HighlightName>
            {l === 'en'
              ? 'In this conversation, Pandith Srikanth Siddhanti explains how he reads a birth chart when families ask about finding work, delays in marriage or starting a family.'
              : 'Udyogam, pelli lo aalasyam, santhaanam gurinchi mee prashnalaku jathakam ela upayogapaduthundo Pandith Srikanth Siddhanti gari maatallo vinandi.'}
          </HighlightName>
        </p>
        <ConsultationFee />
        <Link className="btn" href={siteRoot + '/book'}>
          <CalendarDays size={18} aria-hidden />
          {pages.book[l]}
        </Link>
      </div>
      <VideoPlayer l={l} title={title} />
    </section>
  )
}
export function Home({ l }: Props) {
  return (
    <>
      <section className="hero">
        <Image
          className="land"
          src="/art/river.webp"
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
        />
        <div className="heroInner wrap">
          <div className="heroCopy">
            <VedicInvocation l={l} />
            <h1>
              Mee Jeevithaniki <em>Veda Jyothi</em>
            </h1>
            <p className="focusIntro">
              <strong>Prema, pelli</strong> vishayaallo sandehaalaa?{' '}
              <strong>Udyogam leda vyaapaaramlo</strong> aatankaalaa?{' '}
              <strong>Inti nirmaanam, Vastu, kutumba shaanti</strong> leda{' '}
              <strong>Graha Dosha nivarana</strong> gurinchi <HighlightName /> garini
              sampradinchandi.
            </p>
            <ConsultationFee />
            <div className="actions">
              <Link className="btn" href={siteRoot + '/book'}>
                <CalendarDays size={18} />
                {pages.book[l]}
              </Link>
              <Link className="btn secondary" href={siteRoot + '/services'}>
                {pages.services[l]} <ArrowRight size={18} />
              </Link>
            </div>
          </div>
          <div className="celestial">
            <Halo />
            <Image
              className="wheel"
              width={1254}
              height={1254}
              sizes="(max-width: 760px) 75vw, 38vw"
              loading="eager"
              fetchPriority="high"
              src="/art/wheel.webp"
              alt={
                l === 'en'
                  ? 'Golden sun surrounded by the twelve zodiac figures'
                  : 'Pannendu raashula madhya bangaaru Sooryudu'
              }
            />
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <i key={n} />
            ))}
          </div>
        </div>
      </section>
      <section
        aria-label={l === 'en' ? 'Featured consultations' : 'Prathyeka Jyothishya Sevalu'}
        className="wrap featuredServices"
      >
        {focusAreas.map(([slug, label, Icon]) => (
          <Link key={slug} href={siteRoot + '/services/' + slug}>
            <Icon size={31} strokeWidth={1.45} aria-hidden />
            <span>{label[l]}</span>
          </Link>
        ))}
      </section>
      <ConsultationVideo l={l} />
      <div className="wrap quick">
        {quick.map(([href, name, desc], i) => (
          <Link key={href} href={siteRoot + '/' + href}>
            <QuickIcon i={i} />
            <span>
              {name[l]}
              <small>{desc[l]}</small>
            </span>
            <ChevronRight size={18} />
          </Link>
        ))}
      </div>
      <DailyPanchangam l={l} />
      <Reveal>
        <About l={l} />
      </Reveal>

      <Reveal>
        <section className="wrap blockpad">
          <SectionTitle>
            {l === 'en' ? 'Explore Your Zodiac Sign' : 'Mee Rashi Phalalu Choodandi'}
          </SectionTitle>
          <Signs l={l} />
        </section>
      </Reveal>
      <div className="tint">
        <Process l={l} />
      </div>
      <Reveal>
        <SacredGuidance l={l} />
      </Reveal>
      <Faq l={l} />
    </>
  )
}
