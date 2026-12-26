import { HighlightName } from '@/components/highlight-name'
import Image from 'next/image'
import Link from 'next/link'
import { AddressBar } from './address-bar'
import {
  Phone,
  ArrowRight,
  CalendarDays,
  MapPin,
  MessageCircle,
  ClipboardList,
} from 'lucide-react'
import {
  siteRoot,
  type Lang,
  mapSearch,
  phone,
  whatsapp,
  business,
  enquiry,
  pair as p,
} from '@/lib/business'
import { pages, ui, faq } from '@/content/ui'
import { services, type Service } from '@/content/services'
import { WA, Halo, Divider, ConsultationFee } from './brand'
import { Accordion, Reveal } from './motion'
export type Props = { l: Lang }
const alt = [
  p('A lit brass lamp', 'Veluguthunna ithadi deepam'),
  p('A traditional Kundali', 'Janma chakram'),
  p('Wedding garlands', 'Pelli dandalu'),
  p('Two lotus flowers', 'Rendu thaamara puvvulu'),
  p('A journal and hourglass', 'Pusthakam, isuka gadiyaaram'),
  p('Brass scales', 'Ithadi thraasu'),
  p('A welcoming doorway', 'Thoranamtho alankarinchina gummam'),
  p('Coins in a brass pot', 'Ithadi paatralo naanelu'),
  p('Number tiles', 'Ankela palakalu'),
  p('House model with compass', 'Diksoochitho inti namoona'),
  p('Sundial', 'Soorya gadiyaaram'),
  p('Model of planetary orbits', 'Graha kakshyala namoona'),
  p('Rudraksha beads', 'Rudraaksha maala'),
  p('Armillary sphere', 'Khagola yanthram'),
  p('A manuscript by lamplight', 'Deepam pakkana grantham'),
  p('Temple through a carved arch', 'Thoranam nunchi aalaya darshanam'),
]
export function Art({ id, l }: { id: number } & Props) {
  return (
    <Image className="art" src={'/art/' + id + '.webp'} alt={alt[id][l]} width={307} height={306} />
  )
}
export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="sectionTitle">
      <Divider />
      <h2>{children}</h2>
    </div>
  )
}
export function ContactButtons({ l, topic }: { topic?: string } & Props) {
  return (
    <div className="actions">
      <a className="btn" href={topic ? enquiry(l, topic) : whatsapp}>
        <WA />
        {topic ? ui.enquire[l] : ui.via[l]}
      </a>
      <a className="btn secondary" href={phone}>
        <Phone size={18} />
        {ui.call[l]}
      </a>
    </div>
  )
}
export function CTA({ l }: Props) {
  return (
    <section className="cta">
      <Halo />
      <Halo />
      <div className="wrap relative">
        <Divider />
        <div className="vedicMantra">
          <span aria-hidden="true">ॐ</span>
          <span>
            {l === 'en'
              ? 'Shubham Bhavatu · Sri Guru Brundavana Jyothishyapitam'
              : 'Shubham Bhavatu · Sri Guru Brundavana Jyothishyapitam'}
          </span>
        </div>
        <h2>{ui.book[l]}</h2>
        <ConsultationFee />
        <p className="consultationDetails">
          <HighlightName />
          <span aria-hidden="true"> · </span>
          <span>{business.type[l]}</span>
        </p>
        <ContactButtons l={l} />
      </div>
    </section>
  )
}
export function About({ l, full = false }: Props & { full?: boolean }) {
  return (
    <div className="wrap split blockpad">
      <div className="arch vedicFrame">
        <div className="archInner">
          <Image
            className="art portraitImg"
            src="/images/siddhanti-throne.jpg"
            alt={
              l === 'en'
                ? 'Pandith Srikanth Siddhanti seated on the ceremonial throne at Sri Guru Brundavana Jyothishyapitam'
                : 'Sri Guru Brundavana Jyothishyapitam lo Pandith Srikanth Siddhanti garu'
            }
            width={720}
            height={960}
            sizes="(max-width: 760px) 80vw, 440px"
          />
          <div className="portraitCaption">
            <span>
              <HighlightName />
            </span>
          </div>
        </div>
      </div>
      <div className="aboutHighlight">
        <div className="eyebrow">{l === 'en' ? 'About the Pitam' : 'Maa Peetham Gurinchi'}</div>
        <h2>{business.name[l]}</h2>
        <div className="aboutLeadBadge">
          <span>
            <HighlightName />
          </span>
          <span aria-hidden="true">·</span>
          <span>{business.city[l]}</span>
        </div>
        <div className="vedicStats">
          <div className="vedicStat">
            <strong>20+ Years</strong>
            <span>Vedic Astrology Experience</span>
          </div>
          <div className="vedicStat">
            <strong>50,000+</strong>
            <span>People Guided</span>
          </div>
        </div>
        <p>
          <HighlightName>{ui.about[l]}</HighlightName>
        </p>
        <p>
          <HighlightName>{ui.approach[l]}</HighlightName>
        </p>
        {full ? (
          <>
            <p>{ui.bring[l]}</p>
            <div className="actions">
              <Link className="btn" href={siteRoot + '/book'}>
                {pages.book[l]}
              </Link>
              <Link className="textlink" href={siteRoot + '/gallery'}>
                {pages.gallery[l]} <ArrowRight size={18} />
              </Link>
            </div>
          </>
        ) : (
          <Link className="textlink" href={siteRoot + '/about'}>
            <span>
              About <HighlightName />
            </span>
            <ArrowRight size={18} />
          </Link>
        )}
      </div>
    </div>
  )
}
export function SacredGuidance({ l }: Props) {
  return (
    <section className="vedicBand">
      <div className="wrap split blockpad">
        <div className="aboutHighlight">
          <div className="eyebrow">
            {l === 'en' ? 'Sri Guru Brundavana Jyothishyapitam' : 'Sri Guru Brundavana Jyothishyapitam'}
          </div>
          <h2>
            {l === 'en' ? 'Traditional Vedic Guidance' : 'Veda Jyothishya Maargadarshanam'}
          </h2>
          <p>
            <HighlightName>
              {l === 'en'
                ? 'Namaskaram! Vedic Jyothishya guidance is offered for your questions on marriage, career, business, family, and health. Your concerns are listened to patiently, your horoscope is carefully examined, and clear advice is shared in simple words.'
                : 'Namaskaram! Vivaham, udyogam, vyaparam, kutumbam, aarogyam gurinchi mee sandehaalaku Veda Jyothishyam dwara maargadarshanam andistaaru. Mee samasyanu opikagaa vini, jaatakaanni pariseelinchi, ardhamayye maatallo salaha istaaru.'}
            </HighlightName>
          </p>
          <ContactButtons l={l} />
        </div>
        <div className="arch vedicFrame">
          <div className="archInner">
            <Image
              className="art portraitImg"
              src="/images/siddhanti-temple.jpg"
              alt={
                l === 'en'
                  ? 'Pandith Srikanth Siddhanti in the temple sanctum'
                  : 'Aalayamlo Pandith Srikanth Siddhanti garu'
              }
              width={720}
              height={960}
              sizes="(max-width: 760px) 80vw, 440px"
            />
            <div className="portraitCaption">
              <span>{business.astrologer[l]}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
export function Cards({ l, list = services }: { list?: Service[] } & Props) {
  return (
    <div className="cards">
      {list.map((s) => (
        <article className="card" key={s.slug}>
          <Link href={siteRoot + '/services/' + s.slug}>
            <div className="crop">
              <Art id={services.indexOf(s)} l={l} />
            </div>
            <h3>
              {s.name[l]} <ArrowRight size={18} />
            </h3>
            <p>{s.summary[l]}</p>
          </Link>
          <a className="textlink" href={enquiry(l, s.name[l])}>
            <WA />
            {ui.enquire[l]}
          </a>
        </article>
      ))}
    </div>
  )
}
export function Faq({ l, s }: Props & { s?: Service }) {
  return (
    <div className="wrap blockpad narrow">
      <SectionTitle>{ui.faq[l]}</SectionTitle>
      <Accordion
        rows={(s ? [[s.question, s.answer], faq[0], faq[4]] : faq).map((r) => r.map((x) => x[l]))}
      />
    </div>
  )
}
export function Process({ l }: Props) {
  return (
    <section className="wrap blockpad">
      <SectionTitle>
        {l === 'en' ? 'Your Consultation, Step by Step' : 'Consultation Ela Jaruguthundi?'}
      </SectionTitle>
      <div className="steps">
        {[MessageCircle, ClipboardList, CalendarDays, MapPin].map((Icon, i) => (
          <div key={i}>
            <Icon size={32} />
            <h3>0{i + 1}</h3>
            <p>
              {
                [
                  p(
                    'Call us or send a WhatsApp message.',
                    'Call cheyandi leda WhatsApp lo message pampandi.',
                  ),
                  p('Tell us what you’d like to discuss.', 'Mee sandehaalu cheppandi.'),
                  p('Confirm your appointment time.', 'Kalise time, place confirm chesukondi.'),
                  p(
                    'Visit us in Madeenaguda, Miyapur.',
                    'Hyderabad, Madeenaguda (Miyapur) lo Sri Guru Brundavana Jyothishyapitam ki randi.',
                  ),
                ][i][l]
              }
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
export function ServicePage({ s, l }: Props & { s: Service }) {
  return (
    <>
      <div className="wrap split blockpad">
        <div className="arch">
          <Art l={l} id={services.indexOf(s)} />
        </div>
        <div>
          <h2>{l === 'en' ? 'The traditional perspective' : 'Sampradaayam Prakaaram'}</h2>
          <p>{s.context[l]}</p>
          <h3>{l === 'en' ? 'What we can discuss' : 'Ememi Maatlaadavachu?'}</h3>
          <ul>
            {s.topics[l].split('|').map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <h3>{faq[2][0][l]}</h3>
          <p>
            {ui.bring[l]} {s.bring[l]}
          </p>
          <Link className="btn" href={siteRoot + '/book#' + s.slug}>
            <CalendarDays size={18} />
            {pages.book[l]}
          </Link>
          <ContactButtons l={l} topic={s.name[l]} />
        </div>
      </div>
      <div className="tint">
        <Faq l={l} s={s} />
      </div>
      <div className="wrap blockpad">
        <SectionTitle>{ui.related[l]}</SectionTitle>
        <Cards l={l} list={s.related.map((i) => services[i])} />
      </div>
    </>
  )
}
export function Gallery({ l, photos }: Props & { photos?: { src: string; alt: string }[] }) {
  const defaultPhotos = [
    {
      src: '/images/siddhanti-throne.jpg',
      alt:
        l === 'en'
          ? 'Pandith Srikanth Siddhanti seated on the ceremonial throne'
          : 'Pandith Srikanth Siddhanti garu',
    },
    {
      src: '/images/siddhanti-temple.jpg',
      alt:
        l === 'en'
          ? 'Pandith Srikanth Siddhanti at the temple sanctum'
          : 'Aalayamlo Pandith Srikanth Siddhanti garu',
    },
  ]
  const realPhotos = photos ?? defaultPhotos
  return (
    <div className="wrap blockpad">
      <h2>{business.name[l]}</h2>
      <div className="gallery realGallery">
        {realPhotos.map((a) => (
          <div className="vedicPhotoCard" key={a.src}>
            <Image src={a.src} width={720} height={960} alt={a.alt} />
          </div>
        ))}
      </div>
      <h2 className="mt-12">
        {l === 'en' ? 'Vedic Art and Architecture' : 'Sampradaaya Chitraalu'}
      </h2>
      <p>
        {l === 'en'
          ? 'These illustrations show traditional Vedic objects, sacred geometry, and temple architecture.'
          : 'Ee chitraallo Veda Jyothishyaniki sambandhinchina vasthuvulu, chihnaalu, aalayaalu choodavachu.'}
      </p>
      <div className="gallery">
        {[0, 14, 2, 15, 12, 3, 10, 6].map((i) => (
          <Reveal key={i}>
            <Art id={i} l={l} />
          </Reveal>
        ))}
      </div>
    </div>
  )
}
export function Testimonials({ entries = [] }: { entries?: { quote: string; by: string }[] }) {
  return entries.length ? (
    <section>
      {entries.map((t) => (
        <blockquote key={t.quote}>
          {t.quote}
          <cite>{t.by}</cite>
        </blockquote>
      ))}
    </section>
  ) : null
}
export function Details({ l }: Props) {
  return (
    <div>
      <h2>{business.name[l]}</h2>
      <p>
        {l === 'en' ? 'Astrologer' : 'Jyothishyulu'} · <HighlightName />
      </p>
      <AddressBar l={l} />
      <p className="contactRow">
        <Phone size={19} aria-hidden /> <a href={phone}>{business.phone}</a>
      </p>
      <ContactButtons l={l} />
      <a className="textlink" href={mapSearch}>
        View on Google Maps <ArrowRight size={16} />
      </a>
      <p>
        <HighlightName>{ui.confirm[l]}</HighlightName>
      </p>
    </div>
  )
}
