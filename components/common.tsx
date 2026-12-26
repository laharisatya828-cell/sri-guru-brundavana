import Image from 'next/image'
import Link from 'next/link'
import { AddressBar } from './address-bar'
import {
  Phone,
  ArrowRight,
  CalendarDays,
  MapPin,
  Languages,
  MessageCircle,
  ClipboardList,
} from 'lucide-react'
import { type Lang, mapSearch, phone, whatsapp, business, enquiry, pair as p } from '@/lib/business'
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
        <ConsultationFee l={l} />
        <p>
          {business.astrologer[l]} · {business.type[l]} ·{' '}
          {business.languages.map((v) => v[l]).join(' / ')}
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
            <span>{business.astrologer[l]}</span>
          </div>
        </div>
      </div>
      <div className="aboutHighlight">
        <div className="eyebrow">{l === 'en' ? 'About the Pitam' : 'Maa Peetham Gurinchi'}</div>
        <h2>{business.name[l]}</h2>
        <div className="aboutLeadBadge">
          <span>{business.astrologer[l]}</span>
          <span aria-hidden="true">·</span>
          <span>{business.city[l]}</span>
        </div>
        <div className="vedicStats">
          <div className="vedicStat">
            <strong>25+ {l === 'en' ? 'Years' : 'Yella'}</strong>
            <span>{l === 'en' ? 'Vedic Jyothishya Experience' : 'Veda Jyothishya Anubhavam'}</span>
          </div>
          <div className="vedicStat">
            <strong>50,000+</strong>
            <span>{l === 'en' ? 'People Guided' : 'Mandiki Maargadarshanam'}</span>
          </div>
        </div>
        <p>{ui.about[l]}</p>
        <p>{ui.approach[l]}</p>
        {full ? (
          <>
            <p>{ui.bring[l]}</p>
            <div className="actions">
              <Link className="btn" href={'/' + l + '/book'}>
                {pages.book[l]}
              </Link>
              <Link className="textlink" href={'/' + l + '/gallery'}>
                {pages.gallery[l]} <ArrowRight size={18} />
              </Link>
            </div>
          </>
        ) : (
          <Link className="textlink" href={'/' + l + '/about'}>
            {l === 'en'
              ? 'Read More About Pandith Srikanth Siddhanti'
              : 'Siddhanti gari gurinchi inka chadavandi'}{' '}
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
        <div>
          <div className="eyebrow">
            {l === 'en' ? 'Traditional Vedic Guidance' : 'Veda Jyothishya Maargadarshanam'}
          </div>
          <h2>{l === 'en' ? 'Visiting the Pitam' : 'Peethaniki Ela Raavaali?'}</h2>
          <p>
            {l === 'en'
              ? 'Before travelling to Miyapur, call or send a WhatsApp message to agree on a time and session length with Pandith Srikanth Siddhanti. If you are unsure of your birth time, mention that when you enquire.'
              : 'Miyapur ki bayaludere mundu Pandith Srikanth Siddhanti gariki call leda WhatsApp chesi time confirm chesukondi. Mee puttina time sarigga theliyakapothe munde cheppandi.'}
          </p>
          <AddressBar l={l} />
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
              <span>{business.shortName[l]}</span>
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
          <Link href={'/' + l + '/services/' + s.slug}>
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
                    'Call or message on WhatsApp.',
                    'Call cheyandi leda WhatsApp lo message pampandi.',
                  ),
                  p('Discuss what you’d like to explore.', 'Mee sandehaalu cheppandi.'),
                  p('Confirm a suitable time and place.', 'Kalise time, place confirm chesukondi.'),
                  p(
                    'Meet in person at Sri Guru Brundavana Jyothishyapitam, Madeenaguda (Miyapur), Hyderabad.',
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
          <Link className="btn" href={'/' + l + '/book#' + s.slug}>
            <CalendarDays size={18} />
            {ui.book[l]}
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
      <h2 className="mt-12">{l === 'en' ? 'Illustrative collection' : 'Sampradaaya Chitraalu'}</h2>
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
        {l === 'en' ? 'Astrologer' : 'Jyothishyulu'} · {business.astrologer[l]}
      </p>
      <AddressBar l={l} />
      <p className="contactRow">
        <Languages size={19} aria-hidden /> {business.languages.map((x) => x[l]).join(' / ')}
      </p>
      <p className="contactRow">
        <Phone size={19} aria-hidden /> <a href={phone}>{business.phone}</a>
      </p>
      <ContactButtons l={l} />
      <a className="textlink" href={mapSearch}>
        {l === 'en' ? 'Search on Google Maps' : 'Google Maps lo choodandi'} <ArrowRight size={16} />
      </a>
      <p>{ui.confirm[l]}</p>
    </div>
  )
}
