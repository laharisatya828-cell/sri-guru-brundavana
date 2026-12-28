import { pair as p, type Pair } from '@/lib/business'

export const spiritualTitle = p('Spiritual Services & Guidance', 'దైవిక సేవలు మరియు ఆధ్యాత్మిక మార్గదర్శనం')
export type SpiritualService = {
  slug: string
  title: Pair
  image: string
  alt: Pair
  intro: Pair
  points: Pair[]
  bookingSlug?: string
}

export const spiritual: SpiritualService[] = [
  {
    slug: 'sarpa-samskara',
    title: p('Sarpa Samskara Puja', 'సర్ప సంస్కార పూజ'),
    image: '/spiritual/naga.webp',
    alt: p('Two stone Nagas adorned with flowers', 'పూలతో అలంకరించిన జంట నాగ ప్రతిమలు'),
    intro: p(
      'Explore the different forms of Naga worship and the customs your family follows.',
      'నాగారాధనలోని వివిధ పూజలు, మీ కుటుంబ ఆచారాల గురించి తెలుసుకోండి.',
    ),
    points: [
      p(
        'Discuss when families traditionally observe Sarpa Samskara Puja.',
        'సర్ప సంస్కార పూజను సంప్రదాయంగా ఏ సందర్భాల్లో చేస్తారో తెలుసుకోండి.',
      ),
      p(
        'Learn about the offerings made during Ashlesha Bali Puja.',
        'ఆశ్లేష బలి పూజలో సమర్పించే నైవేద్యాల గురించి అడగండి.',
      ),
      p('Ask how a Naga Pratishtha ceremony is arranged.', 'నాగ ప్రతిష్ఠకు కావలసిన ఏర్పాట్ల గురించి చర్చించండి.'),
      p(
        'Understand the place of Rahu–Ketu Shanti in a horoscope reading.',
        'జాతక పరిశీలనలో రాహు–కేతు శాంతి ప్రాముఖ్యాన్ని తెలుసుకోండి.',
      ),
    ],
  },
  {
    slug: 'kuja-graha-shanti',
    title: p('Kuja Graha Shanti Puja', 'కుజగ్రహ శాంతి పూజ'),
    image: '/spiritual/kuja.webp',
    alt: p('Kuja seated on a ram between temple lamps', 'దీపాల మధ్య మేష వాహనంపై కుజ గ్రహ ప్రతిమ'),
    intro: p(
      'Discuss the position of Kuja in your birth chart and questions about marriage compatibility.',
      'జాతకంలో కుజుడి స్థానం, వివాహ పొంతనకు సంబంధించిన సందేహాలు చర్చించండి.',
    ),
    points: [
      p(
        'Review your chart and ask when Kuja Graha Shanti Puja is suggested.',
        'మీ జాతకాన్ని పరిశీలించి కుజగ్రహ శాంతి పూజను ఎప్పుడు సూచిస్తారో తెలుసుకోండి.',
      ),
      p(
        'Learn how families prepare for Sri Subrahmanya Swamy Abhishekam.',
        'శ్రీ సుబ్రహ్మణ్య స్వామి అభిషేకానికి ఎలా సిద్ధం కావాలో అడగండి.',
      ),
      p(
        'Discuss the purpose and sequence of Kuja Dosha Nivarana Homam.',
        'కుజదోష నివారణ హోమం ఉద్దేశం, నిర్వహించే క్రమం గురించి చర్చించండి.',
      ),
    ],
  },
  {
    slug: 'navagraha-shanti',
    title: p('Navagraha Shanti Puja', 'నవగ్రహ శాంతి పూజ'),
    image: '/spiritual/navagraha.webp',
    alt: p('The nine Navagraha deities with flowers and lamps', 'పూలు, దీపాలతో అలంకరించిన నవగ్రహ విగ్రహాలు'),
    intro: p(
      'Learn how the nine Grahas are honoured in a traditional Navagraha ceremony.',
      'నవగ్రహ పూజలో తొమ్మిది గ్రహాలను సంప్రదాయంగా ఎలా ఆరాధిస్తారో తెలుసుకోండి.',
    ),
    points: [
      p(
        'Discuss the intention behind your Navagraha Shanti Puja.',
        'మీరు నవగ్రహ శాంతి పూజ చేయాలనుకుంటున్న సంకల్పం గురించి చర్చించండి.',
      ),
      p(
        'Learn the significance of arranging the sacred vessels for Navagraha Kalasha Sthapana.',
        'నవగ్రహ కలశ స్థాపనలో కలశాల అమరిక, వాటి ప్రాముఖ్యం తెలుసుకోండి.',
      ),
      p(
        'Ask how the family participates in Navagraha Shanti Homam.',
        'నవగ్రహ శాంతి హోమంలో కుటుంబ సభ్యులు ఎలా పాల్గొనవచ్చో అడగండి.',
      ),
    ],
  },
  {
    slug: 'mangalya-dosha',
    title: p('Mangalya Dosha Analysis', 'మాంగళ్య దోష పరిశీలన'),
    image: '/spiritual/arati.webp',
    alt: p(
      'Two banana plants dressed for a marriage ritual',
      'వివాహ ఆచారం కోసం అలంకరించిన రెండు అరటి మొక్కలు',
    ),
    intro: p(
      'Bring your questions about marriage traditions and the customs followed before a wedding.',
      'వివాహానికి ముందు పాటించే ఆచారాలు, మీ కుటుంబ సంప్రదాయాల గురించి అడగండి.',
    ),
    points: [
      p(
        'Review the birth details traditionally considered in Mangalya Dosha analysis.',
        'మాంగళ్య దోష పరిశీలనలో పరిగణించే జన్మ వివరాలను చర్చించండి.',
      ),
      p(
        'Ask about the symbolism of Arati Chettu Vivaham, a ritual involving a banana plant.',
        'అరటి చెట్టు వివాహం అనే ఆచారం వెనుక భావాన్ని తెలుసుకోండి.',
      ),
      p(
        'Discuss Shiva Parvati worship and how it fits your family tradition.',
        'మీ కుటుంబ సంప్రదాయంలో శివపార్వతుల ఆరాధన గురించి మాట్లాడండి.',
      ),
    ],
  },
  {
    slug: 'shani-dosha',
    title: p('Shani Dosha Analysis', 'శని దోష పరిశీలన'),
    image: '/spiritual/shani.webp',
    alt: p('A stone idol of Shani with a crow', 'కాకి వాహనంతో శని దేవుని ప్రతిమ'),
    intro: p(
      'Discuss Shani in your horoscope and the periods traditionally associated with its transit.',
      'మీ జాతకంలో శని స్థానం, గోచారానికి సంబంధించిన కాలాల గురించి చర్చించండి.',
    ),
    points: [
      p('Locate Shani and the Moon in your birth chart.', 'జన్మ జాతకంలో శని, చంద్రుని స్థానాలను పరిశీలించండి.'),
      p(
        'Learn how the period called Elinati Shani is identified.',
        'ఏలినాటి శని కాలాన్ని ఎలా గుర్తిస్తారో తెలుసుకోండి.',
      ),
      p('Ask how Ashtama Shani differs from Elinati Shani.', 'అష్టమ శనికి, ఏలినాటి శనికి మధ్య తేడా తెలుసుకోండి.'),
      p(
        'Discuss your present concerns and the prayers observed in your family.',
        'ప్రస్తుత సందేహాలు, మీ కుటుంబంలో పాటించే పూజా విధానాలు చర్చించండి.',
      ),
    ],
  },
  {
    slug: 'vedic-homams',
    title: p('Vedic Homams', 'వైదిక హోమాలు'),
    image: '/spiritual/homam.webp',
    alt: p('A sacred fire in a flower-decorated homa kundam', 'పూలతో అలంకరించిన హోమగుండంలో అగ్ని'),
    intro: p(
      'Compare four traditional fire ceremonies and discuss which one suits your occasion.',
      'నాలుగు వైదిక హోమాల గురించి తెలుసుకొని మీ సందర్భానికి ఏది అనుకూలమో చర్చించండి.',
    ),
    points: [
      p(
        'Navagraha Shanti Homam honours the nine Grahas with prayers and offerings.',
        'నవగ్రహ శాంతి హోమంలో తొమ్మిది గ్రహాలకు ఆహుతులు సమర్పిస్తారు.',
      ),
      p(
        'Maha Mrityunjaya Homam centres on the Maha Mrityunjaya mantra.',
        'మహా మృత్యుంజయ హోమంలో మృత్యుంజయ మంత్ర జపానికి ప్రాధాన్యం ఉంటుంది.',
      ),
      p(
        'Chandi Homam is a form of worship dedicated to Goddess Chandi.',
        'చండీ హోమంలో చండీ దేవిని ఆరాధిస్తారు.',
      ),
      p(
        'Rudra Homam is dedicated to Lord Shiva in the form of Rudra.',
        'రుద్ర హోమంలో శివుని రుద్ర స్వరూపాన్ని పూజిస్తారు.',
      ),
    ],
  },
  {
    slug: 'ashlesha-bali',
    title: p('Ashlesha Bali Sarpa Dosha Nivarana Puja', 'ఆశ్లేష బలి సర్పదోష నివారణ పూజ'),
    image: '/spiritual/ashlesha-bali.webp',
    alt: p(
      'A kalasha and two Naga designs prepared for Ashlesha Bali',
      'ఆశ్లేష బలి పూజకు సిద్ధం చేసిన కలశం, నాగుల ముగ్గులు',
    ),
    intro: p(
      'Ask about the Ashlesha Bali tradition and how to prepare for the puja.',
      'ఆశ్లేష బలి సంప్రదాయం, పూజకు కావలసిన ఏర్పాట్ల గురించి అడగండి.',
    ),
    points: [
      p(
        'Discuss the chart reading that prompted your question about Sarpa Dosha.',
        'సర్పదోషం గురించి సందేహం కలిగించిన జాతక అంశాలను చర్చించండి.',
      ),
      p(
        'Learn why Ashlesha Nakshatra is associated with this worship.',
        'ఈ పూజలో ఆశ్లేష నక్షత్రానికి ఉన్న ప్రాముఖ్యం తెలుసుకోండి.',
      ),
      p(
        'Ask about the Naga designs, the kalasha and the offerings used in the puja.',
        'నాగుల ముగ్గులు, కలశం, పూజలో సమర్పించే నైవేద్యాల గురించి అడగండి.',
      ),
      p(
        'Confirm the date, venue and items your family should bring.',
        'పూజ తేదీ, స్థలం, మీ కుటుంబం తీసుకురావలసిన సామగ్రి నిర్ధారించుకోండి.',
      ),
    ],
  },
  {
    slug: 'vastu-dosha-puja',
    title: p('Vastu Dosha Nivarana Puja', 'వాస్తు దోష నివారణ పూజ'),
    image: '/spiritual/vastu-puja.webp',
    alt: p('A Vastu mandala with a brass kalasha and lamps', 'ఇత్తడి కలశం, దీపాలతో వాస్తు మండలం'),
    intro: p(
      'Discuss a Vastu puja for your home, workplace or new building.',
      'ఇల్లు, కార్యాలయం లేదా కొత్త భవనంలో వాస్తు పూజ గురించి చర్చించండి.',
    ),
    points: [
      p(
        'Share a floor plan and indicate the main entrance and room directions.',
        'భవనం ప్లాన్‌లో ప్రధాన ద్వారం, గదుల దిశలు చూపించండి.',
      ),
      p(
        'Explain the specific Vastu concern you would like to discuss.',
        'వాస్తుకు సంబంధించి మీకు ఉన్న ప్రత్యేక సందేహాన్ని వివరించండి.',
      ),
      p(
        'Learn the significance of the Vastu mandala and kalasha in the ceremony.',
        'పూజలో వాస్తు మండలం, కలశం ప్రాముఖ్యం తెలుసుకోండి.',
      ),
      p(
        'Discuss a suitable date and the preparations needed at the property.',
        'పూజకు అనువైన తేదీ, ఆ స్థలంలో చేయాల్సిన ఏర్పాట్లు చర్చించండి.',
      ),
    ],
  },
  {
    slug: 'thumb-reading',
    bookingSlug: 'thumb-impression',
    title: p('Thumb Impression Reading', 'బొటనవేలి ముద్ర పరిశీలన'),
    image: '/spiritual/thumb-reading.webp',
    alt: p(
      'An astrologer examining a thumb impression with a couple',
      'దంపతుల సమక్షంలో బొటనవేలి ముద్రను పరిశీలిస్తున్న జ్యోతిష్యులు',
    ),
    intro: p(
      'See how an astrologer studies the patterns in a thumb impression during an in-person reading.',
      'ప్రత్యక్ష సంప్రదింపులో బొటనవేలి ముద్రలోని రేఖలను ఎలా పరిశీలిస్తారో తెలుసుకోండి.',
    ),
    points: [
      p(
        'Ask how a clear thumb impression is taken during your visit.',
        'సంప్రదింపు సమయంలో బొటనవేలి ముద్రను స్పష్టంగా ఎలా తీసుకుంటారో అడగండి.',
      ),
      p(
        'Look at the curves, loops and whorls in the impression.',
        'ముద్రలోని వంపులు, వలయాలు, సుడులను పరిశీలించండి.',
      ),
      p(
        'Learn how a thumb impression reading differs from a palm reading.',
        'బొటనవేలి ముద్ర పరిశీలనకు, హస్త సాముద్రికానికి మధ్య తేడా తెలుసుకోండి.',
      ),
      p(
        'Discuss your questions if you are unsure of your time of birth.',
        'పుట్టిన సమయం కచ్చితంగా తెలియకపోతే మీ సందేహాలను చర్చించండి.',
      ),
    ],
  },
  {
    slug: 'palm-reading',
    bookingSlug: 'palmistry',
    title: p('Palm Reading', 'అరచేతి రేఖల పరిశీలన'),
    image: '/spiritual/palm-reading.webp',
    alt: p('An astrologer studying the lines of an open palm', 'అరచేతి రేఖలను పరిశీలిస్తున్న జ్యోతిష్యులు'),
    intro: p(
      'Explore the lines and shape of your hands through the tradition of Hasta Samudrikam.',
      'హస్త సాముద్రిక సంప్రదాయంలో అరచేతి ఆకారం, రేఖల గురించి తెలుసుకోండి.',
    ),
    points: [
      p(
        'Compare the shape and markings of your two palms.',
        'రెండు అరచేతుల ఆకారం, గుర్తులను పోల్చి చూడండి.',
      ),
      p(
        'Identify the lines traditionally called the heart, head and life lines.',
        'హృదయ రేఖ, బుద్ధి రేఖ, జీవన రేఖలను గుర్తించండి.',
      ),
      p(
        'Ask how the main lines and raised areas of the palm are read together.',
        'ప్రధాన రేఖలు, అరచేతిలోని పర్వతాలను కలిపి ఎలా పరిశీలిస్తారో అడగండి.',
      ),
      p(
        'Bring a question about work or relationships to guide the conversation.',
        'ఉద్యోగం లేదా సంబంధాల గురించి మీకు ఉన్న ప్రశ్నతో చర్చ ప్రారంభించండి.',
      ),
    ],
  },
]
