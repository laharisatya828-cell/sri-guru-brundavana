import { business, pair as p } from '@/lib/business'
export const pages = {
  '': p('Home', 'Home'),
  about: p('About', 'About'),
  services: p('Our Services', 'Our Services'),
  horoscope: p('Horoscope', 'Rashi Phalalu'),
  panchangam: p('Panchangam', 'Panchangam'),
  contact: p('Contact', 'Contact'),
  gallery: p('Gallery', 'Gallery'),
  book: p('Book Now', 'Book Now'),
  privacy: p('Privacy Policy', 'Privacy Policy'),
  terms: p('Terms & Conditions', 'Niyamaalu'),
}
export type Route = keyof typeof pages
export const routes = Object.keys(pages) as Route[]
export const titles = {
  ...pages,
  '': p('Vedic Astrologer in Hyderabad', 'Hyderabad lo Veda Jyothishyulu'),
  about: p('About Pandith Srikanth Siddhanti', 'Pandith Srikanth Siddhanti Gari Parichayam'),
  services: p('Astrology Services', 'Jyothishya Sevalu'),
  horoscope: p('Explore Your Horoscope', 'Mee Rashi Phalalu'),
  contact: p('Contact Us', 'Mammalni Sampradinchandi'),
  book: p('Book a Consultation', 'Book a Consultation'),
}
export const ui = {
  intro: p(
    'Consult Pandith Srikanth Siddhanti in Hyderabad for a Vedic birth chart reading, marriage compatibility, Vastu or help choosing a Muhurtham.',
    'Jathakam, pelli ponthana leda shubha muhurtham kosam Pandith Srikanth Siddhanti garini neruga kalavandi.',
  ),
  about: p(
    'Pandith Srikanth Siddhanti offers consultations at Sri Guru Brundavana Jyothishyapitam in Madeenaguda, Miyapur. His practice includes Jatakam, palmistry (Hasta Samudrikam), thumb impression reading (Angustha Mudra) and photo reading.',
    'Madeenaguda, Miyapur lo unna Sri Guru Brundavana Jyothishyapitam lo Pandith Srikanth Siddhanti garini sampradinchavachu. Aayana jathakam, hastha saamudrikam, botanaveli mudra, photo aadhaaramga mee prashnalanu parisheelisthaaru.',
  ),
  approach: p(
    'During your consultation, you can ask how your birth chart relates to a decision you face. Pandith Srikanth Siddhanti explains the traditional interpretation and discusses your options with you.',
    'Mee janma kundali tho modalupetti, sampradaaya vivarana mee paristhithiki ekkada saripothundo, mee mundu unna avakaashaalu ento maatlaadukovachu.',
  ),
  read: p('Read More', 'Read More'),
  all: p('View All Services', 'All Services'),
  call: p('Call Now', 'Call Now'),
  wa: p('WhatsApp', 'WhatsApp'),
  book: p('Book Your Consultation', 'Book a Consultation'),
  via: p('Book via WhatsApp', 'Book via WhatsApp'),
  explore: p('Explore Our Services', 'Our Services'),
  faq: p('Frequently Asked Questions', 'Tharachuga Adige Prashnalu'),
  related: p('Related Services', 'Sambandhitha Sevalu'),
  enquire: p('Enquire on WhatsApp', 'Enquire on WhatsApp'),
  confirm: p(
    'Please confirm your appointment time and meeting place directly with Pandith Srikanth Siddhanti.',
    'Pandith Srikanth Siddhanti garitho time, place kharaaru chesukunna tharvaathe mee appointment confirm avuthundi.',
  ),
  bring: p(
    'Bring your date, time and place of birth if you know them, along with any questions. Let us know if your birth time is approximate.',
    'Veelaithe mee puttina date, time, place vivaraalatho paatu mee prashnalu theesukurandi. Time sarigga theliyakapothe aa vishayam cheppandi.',
  ),
}
export const faq = [
  [
    p('How do I arrange a consultation?', 'Appointment ela book chesukovaali?'),
    p(
      'Call or send a WhatsApp enquiry with the topic you would like to discuss and a convenient date.',
      'Meeru maatlaadaalanukune vishayam, meeku anuvaina date phone leda WhatsApp lo cheppandi.',
    ),
  ],
  [
    p('Where do consultations take place?', 'Ekkada kalavaali?'),
    p(
      `We meet in person at ${business.name.en}, ${business.street.en}, Hyderabad.`,
      'Hyderabad lo Madeenaguda (Miyapur), Mythri Nagar Venkateshwara Swami Temple Arch, Triveni Talent School daggara, H.No. 5-194/A ki randi.',
    ),
  ],
  [p('What information should I bring?', 'Em vivaraalu theesukuraavaali?'), ui.bring],
  [
    p('Can I consult without exact birth time?', 'Janma samayam theliyakapothe ela?'),
    p(
      'Yes. Guidance can also be given through palmistry (Hasta Samudrikam), thumb impression (Angustha Mudra), and photo reading.',
      'Avunu. Hastha saamudrikam, botanaveli mudra, mariyu photo aadhaaramga kooda sampradinchavachu.',
    ),
  ],
  [
    p('How much is a consultation?', 'Consultation fee entha?'),
    p(
      `An in-person consultation costs ${business.consultationFee}. Call or message us on WhatsApp to arrange a time.`,
      `Direct Consultation fee ${business.consultationFee}. Meeku anuvaina time kosam call cheyandi leda WhatsApp lo message pampandi.`,
    ),
  ],
  [p('How do I confirm an appointment?', 'Appointment eppudu confirm avuthundi?'), ui.confirm],
]
