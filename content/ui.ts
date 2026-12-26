import { business, pair as p } from '@/lib/business'
export const pages = {
  '': p('Home', 'Home'),
  about: p('About', 'Parichayam'),
  services: p('Services', 'Sevalu'),
  horoscope: p('Horoscope', 'Rashi Phalalu'),
  panchangam: p('Panchangam', 'Panchangam'),
  contact: p('Contact', 'Contact'),
  gallery: p('Gallery', 'Gallery'),
  book: p('Book Consultation', 'Book Cheyandi'),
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
  book: p('Book a Consultation', 'Consultation Book Cheyandi'),
}
export const ui = {
  intro: p(
    'Meet Pandith Srikanth Siddhanti in person for a Jatakam reading, marriage matching or guidance on choosing a Muhurtham.',
    'Jathakam, pelli ponthana leda shubha muhurtham kosam Pandith Srikanth Siddhanti garini neruga kalavandi.',
  ),
  about: p(
    'Pandith Srikanth Siddhanti offers consultations in Telugu and English at Sri Guru Brundavana Jyothishyapitam in Madeenaguda, Miyapur. His practice includes Jatakam, palmistry (Hasta Samudrikam), thumb impression reading (Angustha Mudra) and photo reading.',
    'Madeenaguda, Miyapur lo unna Sri Guru Brundavana Jyothishyapitam lo Pandith Srikanth Siddhanti garini Telugu leda English lo sampradinchavachu. Aayana jathakam, hastha saamudrikam, botanaveli mudra, photo aadhaaramga mee prashnalanu parisheelisthaaru.',
  ),
  approach: p(
    'A birth chart gives the conversation a starting point. Together you can explore how traditional interpretations relate to your circumstances, where they feel less relevant and which choices remain open to you.',
    'Mee janma kundali tho modalupetti, sampradaaya vivarana mee paristhithiki ekkada saripothundo, mee mundu unna avakaashaalu ento maatlaadukovachu.',
  ),
  read: p('Read More', 'Inka Chadavandi'),
  all: p('View All Services', 'Anni Sevalu'),
  call: p('Call Now', 'Call Cheyandi'),
  wa: p('WhatsApp', 'WhatsApp'),
  book: p('Book Your Consultation', 'Consultation Book Cheyandi'),
  via: p('Book via WhatsApp', 'WhatsApp lo Book Cheyandi'),
  explore: p('Explore Our Services', 'Sevalu Choodandi'),
  faq: p('Frequently Asked Questions', 'Tharachuga Adige Prashnalu'),
  related: p('Related Services', 'Sambandhitha Sevalu'),
  enquire: p('Enquire on WhatsApp', 'WhatsApp lo Adagandi'),
  confirm: p(
    'Your appointment is confirmed only when you agree on a time and meeting place directly with Pandith Srikanth Siddhanti.',
    'Pandith Srikanth Siddhanti garitho meeru kalise time, place kharaaru chesukunna tharvaathe mee appointment confirm avuthundi.',
  ),
  bring: p(
    'If available, bring your birth date, time and place, along with any questions you want to discuss. Mention any uncertainty about the time.',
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
    p('Where are consultations conducted?', 'Ekkada kalavaali?'),
    p(
      'Consultations take place in person at Mythrinager Venkateshwara Swami Temple Arch, Near Triveni Talent School, House No. 5-194/A, Madeenaguda (Miyapur), Hyderabad.',
      'Hyderabad lo Madeenaguda (Miyapur), Mythri Nagar Venkateshwara Swami Temple Arch, Triveni Talent School daggara, H.No. 5-194/A ki randi.',
    ),
  ],
  [p('What information should I bring?', 'Em vivaraalu theesukuraavaali?'), ui.bring],
  [
    p('Are consultations available in Telugu?', 'Telugu lo maatlaadavachaa?'),
    p(
      'Yes. Choose Telugu or English when you enquire.',
      'Avunu. Appointment adigetappudu Telugu leda English enchukondi.',
    ),
  ],
  [
    p('How much is a consultation?', 'Consultation fee entha?'),
    p(
      `An in-person consultation costs ${business.consultationFee}. Call or message us on WhatsApp to arrange a time.`,
      `Neruga consultation ki ${business.consultationFee} maatrame. Time confirm chesukovadaaniki call leda WhatsApp cheyandi.`,
    ),
  ],
  [p('How do I confirm an appointment?', 'Appointment eppudu confirm avuthundi?'), ui.confirm],
]
