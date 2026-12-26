import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  ChevronRight,
  CalendarDays,
  MapPin,
  Languages,
  HeartHandshake,
  BriefcaseBusiness,
  Store,
  House,
  UsersRound,
  Orbit,
} from 'lucide-react'
import { business, pair as p } from '@/lib/business'

import { ConsultationFee, Halo, VedicInvocation } from './brand'
import { About, Faq, Process, SacredGuidance, SectionTitle, type Props } from './common'
import { Reveal } from './motion'
import { VideoPlayer } from './video-player'
import { DailyPanchangam } from './interactive'
import { Signs } from './signs'
const focusAreas = [
  ['relationships', p('Love & Marriage', 'ప్రేమ, పెళ్లి సమస్యలు'), HeartHandshake],
  ['career', p('Job & Career', 'ఉద్యోగ ఆటంకాలు'), BriefcaseBusiness],
  ['business', p('Business', 'వ్యాపార ఆటంకాలు'), Store],
  ['vastu', p('Home & Vastu', 'గృహ నిర్మాణం, వాస్తు'), House],
  ['family', p('Family Harmony', 'కుటుంబ శాంతి'), UsersRound],
  ['graha-dosha', p('Graha Dosha', 'గ్రహ దోష నివారణ'), Orbit],
] as const
const quick = [
  ['horoscope', p('Rashi Phalalu', 'రాశి ఫలాలు'), p('Explore your sign', 'మీ రాశిని చూడండి')],
  ['panchangam', p('Panchangam', 'పంచాంగం'), p('View Hindu calendar', 'పంచాంగం చూడండి')],
  ['tools#kundali', p('Free Kundali', 'ఉచిత జాతకం'), p('Generate birth chart', 'జన్మ చక్రం పొందండి')],
  ['tools#matching', p('Nadi Matching', 'నాడీ పొంతన'), p('Compare birth stars', 'నక్షత్రాలు పోల్చండి')],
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
          <g key={2}>
            <rect x="8" y="8" width="48" height="48" rx="1" />
            <path d="M11 11h42v42H11zM11 11l42 42M11 53l42-42M11 32l21 21 21-21-21-21z" />
            <circle cx="32" cy="21" r="2" />
            <circle cx="22" cy="32" r="2" />
            <path d="M27 42h9M40 32h5m-2.5-2.5v5" />
          </g>,
          <g key={3}>
            <circle cx="22" cy="37" r="15" />
            <circle cx="42" cy="37" r="15" />
            <circle cx="22" cy="37" r="11.5" />
            <circle cx="42" cy="37" r="11.5" />
            <path d="M16 16l3-5h6l3 5-6 6zM16 16h12M22 11v5m17 4-6-6q-2-8 6-5 8-3 6 5zM52 15v8m-4-4h8" />
          </g>,
        ][i]
      }
    </svg>
  )
}
function ConsultationVideo({ l }: Props) {
  const title =
    l === 'en' ? 'Why do the same problems keep coming back?' : 'కొన్ని సమస్యలు మళ్లీ మళ్లీ ఎందుకు వస్తాయి?'
  return (
    <section className="consultationVideo wrap" aria-labelledby="video-title">
      <div className="videoCopy">
        <div className="eyebrow">
          {l === 'en' ? 'Telugu video · 48 seconds' : 'తెలుగు వీడియో · 48 సెకన్లు'}
        </div>
        <h2 id="video-title">{title}</h2>
        <p>
          {l === 'en'
            ? 'Watch this short conversation about how a traditional Jatakam reading approaches questions about finding a job, delays in marriage and starting a family.'
            : 'ఉద్యోగం, వివాహ ఆలస్యం, సంతానం గురించి వచ్చే ప్రశ్నలను జాతక పరిశీలనలో ఎలా చూస్తారో ఈ చిన్న సంభాషణలో వినండి.'}
        </p>
        <ConsultationFee l={l} />
        <Link className="btn" href={'/' + l + '/book'}>
          <CalendarDays size={18} aria-hidden />
          {l === 'en' ? 'Book Consultation' : 'సంప్రదింపులకు సమయం కోరండి'}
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
              {l === 'en' ? (
                <>
                  <em>Vedic Light</em> for Your Life
                </>
              ) : (
                <>
                  మీ జీవితానికి <em>వేద జ్యోతి</em>
                </>
              )}
            </h1>
            <p className="focusIntro">
              {l === 'te' ? (
                <>
                  <strong>ప్రేమ వివాహ మరియు పెళ్లి సమస్యల పరిష్కారం</strong> నుండి{' '}
                  <strong>ఉద్యోగ, వ్యాపార ఆటంకాల నివారణ</strong> వరకు; అలాగే{' '}
                  <strong>గృహ నిర్మాణ, వాస్తు సమస్యలు</strong>, <strong>కుటుంబ శాంతి</strong> మరియు{' '}
                  <strong>గ్రహ దోష నివారణ</strong> కోసం మీ పరిస్థితికి తగిన విధంగా స్పష్టమైన వేద జ్యోతిష్య మార్గదర్శనం
                  అందించబడుతుంది.
                </>
              ) : (
                <>
                  Consult Pandith Srikanth Siddhanti for Vedic guidance on{' '}
                  <strong>love and marriage</strong>, obstacles in your{' '}
                  <strong>career or business</strong>, <strong>home construction and Vastu</strong>,{' '}
                  <strong>family harmony</strong> or traditional{' '}
                  <strong>Graha Dosha remedies</strong>.
                </>
              )}
            </p>
            <div className="visitLine">
              <Link href={'/' + l + '/contact'}>
                <MapPin size={17} />
                {l === 'en' ? 'Miyapur' : 'మియాపూర్'}
              </Link>
              <span>
                <Languages size={18} />
                {business.languages.map((v) => v[l]).join(' & ')}
              </span>
            </div>
            <ConsultationFee l={l} />
            <div className="actions">
              <Link className="btn" href={'/' + l + '/book'}>
                <CalendarDays size={18} />
                {l === 'en' ? 'Book Consultation' : 'సమయం కోరండి'}
              </Link>
              <Link className="btn secondary" href={'/' + l + '/services'}>
                {l === 'en' ? 'View Services' : 'సేవలు చూడండి'} <ArrowRight size={18} />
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
                  : 'పన్నెండు రాశుల మధ్య బంగారు సూర్యుడు'
              }
            />
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <i key={n} />
            ))}
          </div>
        </div>
      </section>
      <section
        aria-label={l === 'en' ? 'Featured consultations' : 'ప్రత్యేక జ్యోతిష్య సేవలు'}
        className="wrap featuredServices"
      >
        {focusAreas.map(([slug, label, Icon]) => (
          <Link key={slug} href={'/' + l + '/services/' + slug}>
            <Icon size={31} strokeWidth={1.45} aria-hidden />
            <span>{label[l]}</span>
          </Link>
        ))}
      </section>
      <ConsultationVideo l={l} />
      <div className="wrap quick">
        {quick.map(([href, name, desc], i) => (
          <Link key={href} href={'/' + l + '/' + href}>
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
            {l === 'en'
              ? 'Dwadasa Rashi · Explore Your Zodiac Sign'
              : 'ద్వాదశ రాశులు · మీ రాశి ఫలాలు తెలుసుకోండి'}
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
