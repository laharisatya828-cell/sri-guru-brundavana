export type Lang = 'en' | 'te'
// Keep existing links and bookmarks independent of the published language.
export const siteRoot = '/te'
export const siteLanguage = 'te' satisfies Lang
export type Pair = { en: string; te: string }
export const pair = (en: string, te: string): Pair => ({ en, te })
export const business = {
  name: pair('Sri Guru Brundavana Jyothishyapitam', 'Sri Guru Brundavana Jyothishyapitam'),
  shortName: pair('Sri Guru Brundavana', 'Sri Guru Brundavana'),
  subtitle: pair('Jyothishyapitam', 'Jyothishyapitam'),
  astrologer: pair('Pandith Srikanth Siddhanti', 'Pandith Srikanth Siddhanti'),
  shortAstrologer: pair('Srikanth Siddhanti', 'Srikanth Siddhanti'),
  street: pair(
    'Mythri Nagar Venkateshwara Swami Temple Arch, near Triveni Talent School, House No. 5-194/A, Madeenaguda (Miyapur)',
    'Mythri Nagar Venkateshwara Swami Temple Arch, Triveni Talent School daggara, H.No. 5-194/A, Madeenaguda (Miyapur)',
  ),
  city: pair('Hyderabad', 'Hyderabad'),
  region: pair('Telangana', 'Telangana'),
  country: pair('India', 'India'),
  phone: '+91 6366888444',
  consultationFee: '₹499',
  languages: [pair('Telugu', 'Telugu'), pair('English', 'English')],
  timeZone: 'Asia/Kolkata',
  type: pair('In-person consultations', 'Neruga Consultation'),
}
// Google matches the business near Triveni Talent School by name. The full landmark address resolves elsewhere.
const destination = encodeURIComponent(
  process.env.NEXT_PUBLIC_MAP_LOCATION?.trim() || business.name.en + ', Madinaguda, Hyderabad',
)
export const mapSearch = 'https://www.google.com/maps/search/?api=1&query=' + destination
export const mapEmbed = () =>
  'https://www.google.com/maps?q=' + destination + '&hl=en&z=17&output=embed'
const number = business.phone.replace(/\s/g, '')
export const phone = 'tel:' + number,
  whatsapp = 'https://wa.me/' + number.slice(1)
export const address = (l: Lang) =>
  [business.street[l], business.city[l], business.region[l], business.country[l]].join(', ')
export const enquiry = (l: Lang, topic: string) =>
  whatsapp +
  '?text=' +
  encodeURIComponent(
    l === 'en'
      ? `Namaste, ${business.name.en}. I would like to enquire about an in-person consultation for ${topic} in ${business.city.en}. Please confirm availability.`
      : `Namaskaaram, ${business.name.te}. ${topic} gurinchi ${business.city.te} lo nerugaa kalavaalanukuntunnaanu. Ye dates available ga unnaayo cheppandi.`,
  )
export const today = (now: Date = new Date()) =>
  new Intl.DateTimeFormat('sv-SE', { timeZone: business.timeZone }).format(now)
export const localized = (date: string) =>
  new Date(date + 'T12:00:00+05:30').toLocaleDateString('en-IN', {
    timeZone: business.timeZone,
    dateStyle: 'long',
  })
