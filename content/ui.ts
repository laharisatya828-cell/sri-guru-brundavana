import { business, pair as p } from '@/lib/business'
export const pages = {
  '': p('Home', 'ముఖపుట'),
  about: p('About', 'పరిచయం'),
  services: p('Services', 'సేవలు'),
  horoscope: p('Horoscope', 'రాశి ఫలాలు'),
  panchangam: p('Panchangam', 'పంచాంగం'),
  tools: p('Astrology Tools', 'జ్యోతిష పరికరాలు'),
  blog: p('Blog', 'వ్యాసాలు'),
  contact: p('Contact', 'సంప్రదించండి'),
  gallery: p('Gallery', 'చిత్రమాలిక'),
  book: p('Book Consultation', 'సమయం కోరండి'),
  privacy: p('Privacy Policy', 'గోప్యతా విధానం'),
  terms: p('Terms & Conditions', 'నియమ నిబంధనలు'),
  disclaimer: p('Astrology Disclaimer', 'జ్యోతిష్యంపై గమనిక'),
}
export type Route = keyof typeof pages
export const routes = Object.keys(pages) as Route[]
export const titles = {
  ...pages,
  '': p('Vedic Astrologer in Hyderabad', 'హైదరాబాద్‌లో వేద జ్యోతిష్యులు'),
  about: p('About Pandith Srikanth Siddhanti', 'పండిత్ శ్రీకాంత్ సిద్ధాంతి పరిచయం'),
  services: p('Astrology Services', 'జ్యోతిష్య సేవలు'),
  horoscope: p('Explore Your Horoscope', 'మీ రాశి ఫలాలు'),
  blog: p('Astrology Journal', 'జ్యోతిష్య వ్యాసాలు'),
  contact: p('Contact Us', 'మమ్మల్ని సంప్రదించండి'),
  book: p('Book a Consultation', 'సంప్రదింపులకు సమయం కోరండి'),
}
export const ui = {
  intro: p(
    'Meet Pandith Srikanth Siddhanti in person for a Jatakam reading, marriage matching or guidance on choosing a Muhurtham.',
    'జాతక పరిశీలన, వివాహ పొంతన లేదా శుభ ముహూర్తం కోసం పండిత్ శ్రీకాంత్ సిద్ధాంతి గారిని ప్రత్యక్షంగా సంప్రదించండి.',
  ),
  about: p(
    'Pandith Srikanth Siddhanti offers consultations in Telugu and English at Sri Guru Brundavana Jyothishyapitam in Madeenaguda, Miyapur. His practice includes Jatakam, palmistry (Hasta Samudrikam), thumb impression reading (Angustha Mudra) and photo reading.',
    'మదీనాగూడ, మియాపూర్‌లోని శ్రీ గురు బృందావన జ్యోతిష్యపీఠంలో పండిత్ శ్రీకాంత్ సిద్ధాంతి గారు తెలుగు, ఆంగ్ల భాషల్లో సంప్రదింపులు అందిస్తారు. జాతకం, హస్త సాముద్రికం, బొటనవేలి ముద్ర, ఫోటో పరిశీలన ఆయన అనుసరించే పద్ధతులు.',
  ),
  approach: p(
    'A birth chart gives the conversation a starting point. Together you can explore how traditional interpretations relate to your circumstances, where they feel less relevant and which choices remain open to you.',
    'జన్మ కుండలి ఈ చర్చకు ఆధారం. సంప్రదాయ వ్యాఖ్యానాలు మీ పరిస్థితులకు ఎలా వర్తిస్తాయి, ఎక్కడ వర్తించవు, మీ ముందున్న మార్గాలేమిటి అనే విషయాలను చర్చించవచ్చు.',
  ),
  read: p('Read More', 'మరింత చదవండి'),
  all: p('View All Services', 'అన్ని సేవలు'),
  call: p('Call Now', 'కాల్ చేయండి'),
  wa: p('WhatsApp', 'వాట్సాప్'),
  book: p('Book Your Consultation', 'సంప్రదింపులకు సమయం కోరండి'),
  via: p('Book via WhatsApp', 'వాట్సాప్‌లో సమయం కోరండి'),
  explore: p('Explore Our Services', 'సేవలను చూడండి'),
  faq: p('Frequently Asked Questions', 'తరచూ అడిగే ప్రశ్నలు'),
  related: p('Related Services', 'సంబంధిత సేవలు'),
  enquire: p('Enquire on WhatsApp', 'వాట్సాప్‌లో అడగండి'),
  notice: p(
    'Astrology is a traditional interpretive practice. It has no scientifically established ability to predict outcomes.',
    'జ్యోతిష్యం ఒక సంప్రదాయ విశ్లేషణ పద్ధతి. భవిష్యత్తును అంచనా వేయగలదని శాస్త్రీయంగా నిరూపితం కాలేదు.',
  ),
  confirm: p(
    'Your appointment is confirmed only when you agree on a time and meeting place directly with Pandith Srikanth Siddhanti.',
    'పండిత్ శ్రీకాంత్ సిద్ధాంతితో నేరుగా మాట్లాడి సమయం, కలిసే ప్రదేశం నిర్ణయించుకున్న తర్వాతే మీ అపాయింట్‌మెంట్ ఖరారవుతుంది.',
  ),
  bring: p(
    'If available, bring your birth date, time and place, along with any questions you want to discuss. Mention any uncertainty about the time.',
    'వీలైతే జన్మ తేదీ, సమయం, ప్రదేశం వివరాలతో పాటు మీ ప్రశ్నలు తెచ్చుకోండి. సమయం కచ్చితంగా తెలియకపోతే ఆ విషయం చెప్పండి.',
  ),
}
export const faq = [
  [
    p('How do I arrange a consultation?', 'సంప్రదింపులకు సమయం ఎలా కోరాలి?'),
    p(
      'Call or send a WhatsApp enquiry with the topic you would like to discuss and a convenient date.',
      'మీరు చర్చించాలనుకునే అంశం, మీకు అనువైన తేదీని ఫోన్ లేదా వాట్సాప్ ద్వారా తెలియజేయండి.',
    ),
  ],
  [
    p('Where are consultations conducted?', 'ఎక్కడ కలవాలి?'),
    p(
      'Consultations take place in person at Mythrinager Venkateshwara Swami Temple Arch, Near Triveni Talent School, House No. 5-194/A, Madeenaguda (Miyapur), Hyderabad.',
      'ప్రత్యక్ష సంప్రదింపులు హైదరాబాద్, మదీనాగూడ (మియాపూర్), మైత్రీనగర్ వెంకటేశ్వర స్వామి ఆలయ ఆర్చ్, త్రివేణి టాలెంట్ స్కూల్ దగ్గర, ఇంటి నం. 5-194/A వద్ద జరుగుతాయి.',
    ),
  ],
  [p('What information should I bring?', 'ఏ వివరాలు తీసుకురావాలి?'), ui.bring],
  [
    p('Are consultations available in Telugu?', 'తెలుగులో మాట్లాడవచ్చా?'),
    p(
      'Yes. Choose Telugu or English when you enquire.',
      'అవును. మీరు సమయం అడిగేటప్పుడు తెలుగు లేదా ఆంగ్లం ఎంచుకోండి.',
    ),
  ],
  [
    p('How much is a consultation?', 'సంప్రదింపు రుసుము ఎంత?'),
    p(
      `An in-person consultation costs ${business.consultationFee}. Call or message us on WhatsApp to arrange a time.`,
      `ప్రత్యక్ష సంప్రదింపు రుసుము ${business.consultationFee} మాత్రమే. సమయం ఖరారు చేసుకోవడానికి ఫోన్ లేదా వాట్సాప్‌లో సంప్రదించండి.`,
    ),
  ],
  [p('How do I confirm an appointment?', 'అపాయింట్‌మెంట్ ఎలా ఖరారవుతుంది?'), ui.confirm],
]
