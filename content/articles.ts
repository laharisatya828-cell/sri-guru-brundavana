import { pair as p, type Pair } from '@/lib/business'
export const categories = [
  p('Foundations', 'ప్రాథమిక అంశాలు'),
  p('Relationships', 'బంధాలు'),
  p('Calendar', 'కాల గణన'),
  p('Practical guides', 'ఉపయోగకర సూచనలు'),
]
function article(
  slug: string,
  category: number,
  image: number,
  title: Pair,
  lead: Pair,
  ...sections: [Pair, Pair][]
) {
  return { slug, category, image, title, lead, sections }
}
export const articles = [
  article(
    'vedic-astrology',
    0,
    14,
    p('Understanding Vedic astrology', 'వేద జ్యోతిష్యం అంటే ఏమిటి?'),
    p(
      'A birth chart is a map of the sky drawn for one place and time. Reading that map involves a second step, the interpretation of symbols.',
      'ఒక ప్రదేశంలో ఒక సమయంలో ఆకాశం ఎలా ఉందో తెలిపే పటమే జన్మ కుండలి. ఆ పటంలోని చిహ్నాలకు అర్థం చెప్పడం రెండో దశ.',
    ),
    [
      p('The sky and the story', 'ఆకాశం, వ్యాఖ్యానం'),
      p(
        'An ephemeris gives the positions of the planets. An astrologer places these in signs and houses, then asks how their traditional associations might relate to a question. Calculating a position accurately does not prove its symbolic meaning.',
        'ఖగోళ పట్టిక గ్రహాల స్థానాలను తెలుపుతుంది. జ్యోతిష్యులు వాటిని రాశులు, భావాల్లో ఉంచి మీ ప్రశ్నతో వాటి సంప్రదాయ అర్థాలకు సంబంధం ఎలా ఉందో చూస్తారు. గ్రహ స్థానాన్ని కచ్చితంగా లెక్కించినంత మాత్రాన దానికి ఆపాదించిన అర్థం నిజమని నిరూపణ కాదు.',
      ),
    ],
    [
      p('Try a specific question', 'నిర్దిష్టంగా అడగండి'),
      p(
        'Suppose you are considering a move. Ask what the fourth house means in a discussion about home. Then bring the conversation back to everyday details. Who will support you in a new city? What will the commute cost?',
        'ఊరు మారాలని అనుకుంటున్నారనుకోండి. ఇంటి గురించి మాట్లాడేటప్పుడు చతుర్థ భావం ప్రాధాన్యం అడగండి. తర్వాత రోజువారీ విషయాలపై దృష్టి పెట్టండి. కొత్త ఊరిలో మీకు తోడు ఎవరు? ప్రయాణ ఖర్చు ఎంత?',
      ),
    ],
  ),
  article(
    'kundali-matching',
    1,
    2,
    p('What Kundali matching can tell a couple', 'వివాహ పొంతనను ఎలా అర్థం చేసుకోవాలి?'),
    p(
      'Many families compare two birth charts before marriage. Understanding what is compared can make a sensitive conversation easier.',
      'చాలా కుటుంబాలు పెళ్లికి ముందు జాతకాలు పోలుస్తాయి. వేటిని పోలుస్తారో తెలిస్తే సున్నితమైన విషయాల గురించి మాట్లాడటం సులభం.',
    ),
    [
      p('Inside the score', 'గుణాల వెనుక'),
      p(
        'Ashtakoota matching compares eight traditional factors. Nadi is one of these. It assigns birth stars to three groups. Even a complete score does not capture how two people listen, disagree or share financial responsibilities.',
        'అష్టకూట పద్ధతిలో ఎనిమిది అంశాలు పోలుస్తారు. వాటిలో నాడి ఒకటి. ఇందులో జన్మ నక్షత్రాలను మూడు వర్గాలుగా విభజిస్తారు. అన్ని గుణాలు కలిసినా ఇద్దరూ ఒకరి మాట మరొకరు ఎలా వింటారు, విభేదాలు ఎలా పరిష్కరించుకుంటారు అనేది తెలియదు.',
      ),
    ],
    [
      p('Make room for both voices', 'ఇద్దరి మాటకూ విలువ'),
      p(
        'Ask permission before sharing either person’s details. Set aside time away from the chart to talk about work, family expectations, finances and consent. Each person should feel free to say no.',
        'జన్మ వివరాలు ఇచ్చే ముందు అనుమతి అడగండి. జాతకం పక్కన పెట్టి వృత్తి, కుటుంబ అంచనాలు, ఆర్థిక విషయాలు, సమ్మతి గురించి మాట్లాడుకోండి. ఇష్టం లేదని చెప్పే స్వేచ్ఛ ఇద్దరికీ ఉండాలి.',
      ),
    ],
  ),
  article(
    'twelve-rashis',
    0,
    13,
    p('A guide to the twelve Rashis', 'పన్నెండు రాశుల పరిచయం'),
    p(
      'The zodiac is divided into twelve signs of 30 degrees each. A Rashi is one of these divisions.',
      'రాశి చక్రంలోని 360 డిగ్రీలను 30 డిగ్రీల చొప్పున పన్నెండు భాగాలు చేస్తారు. ఒక్కో భాగమే ఒక రాశి.',
    ),
    [
      p('Three questions, three signs', 'మూడు ప్రశ్నలు, మూడు రాశులు'),
      p(
        'Janma Rashi asks where the Moon was at birth. Lagna asks which sign was rising on the eastern horizon. A Western Sun sign usually uses the tropical position of the Sun. These can give three different answers for one person.',
        'పుట్టినప్పుడు చంద్రుడు ఎక్కడ ఉన్నాడో తెలిపేది జన్మ రాశి. తూర్పున ఉదయిస్తున్న రాశి లగ్నం. పాశ్చాత్య సూర్య రాశికి సాధారణంగా సాయన సూర్య స్థానాన్ని తీసుకుంటారు. ఒకే వ్యక్తికి ఈ మూడు వేర్వేరుగా ఉండవచ్చు.',
      ),
    ],
    [
      p('Four elements', 'నాలుగు తత్త్వాలు'),
      p(
        'Starting with Aries, the pattern fire, earth, air and water repeats three times. A shared element gives two signs a common theme. It cannot describe every person born under those signs.',
        'మేషంతో మొదలుపెట్టి అగ్ని, భూమి, వాయువు, జలం అనే క్రమం మూడుసార్లు వస్తుంది. ఒకే తత్త్వం ఉన్న రాశులకు కొన్ని పోలికలు చెబుతారు. ఆ రాశుల్లో పుట్టిన అందరి స్వభావాన్ని ఇవి వివరించలేవు.',
      ),
    ],
  ),
  article(
    'nakshatras',
    0,
    11,
    p('An introduction to Nakshatras', 'నక్షత్రాల పరిచయం'),
    p(
      'You may know your family’s birth star tradition. How does a star name come from a moving Moon?',
      'కుటుంబంలో జన్మ నక్షత్రం గురించి విని ఉంటారు. కదిలే చంద్రుడితో నక్షత్రానికి సంబంధం ఏమిటి?',
    ),
    [
      p('Following the Moon', 'చంద్ర గమనం'),
      p(
        'The common 27-part system divides the sidereal circle into equal arcs of 13°20′. The Moon’s position within one of them supplies the birth star. Each arc has four smaller parts, called Padas, of 3°20′ each.',
        'ప్రచలిత పద్ధతిలో నిరయన రాశి చక్రాన్ని 13°20′ చొప్పున 27 భాగాలుగా విభజిస్తారు. జన్మ సమయంలో చంద్రుడు ఉన్న భాగమే జన్మ నక్షత్రం. ప్రతి నక్షత్రంలో 3°20′ చొప్పున నాలుగు పాదాలుంటాయి.',
      ),
    ],
    [
      p('When a few minutes matter', 'నిమిషాల తేడా'),
      p(
        'If a birth falls near the end of a Pada, try entering the earliest and latest plausible times. When the answers differ, keep both and discuss the uncertainty.',
        'పాదం చివరలో జననం జరిగితే మీకు తెలిసిన సమయ పరిధిలో మొదటి, చివరి సమయాలతో లెక్క చూడండి. ఫలితాలు మారితే రెండూ గుర్తుంచుకొని ఆ అనిశ్చితిని చర్చించండి.',
      ),
    ],
  ),
  article(
    'muhurtham',
    2,
    10,
    p('Choosing a Muhurtham for a ceremony', 'శుభకార్యానికి ముహూర్తం'),
    p(
      'A family booking a wedding hall needs a date. A priest may ask which moment of the ceremony the family wants to time.',
      'కల్యాణ మండపం కోసం తేదీ కావాలి. పురోహితులు కార్యక్రమంలోని ఏ ఘట్టానికి సమయం కావాలని అడగవచ్చు.',
    ),
    [
      p('Define the moment', 'ఘట్టం నిర్ణయించండి'),
      p(
        'In a Telugu wedding, a family might focus on Jeelakarra Bellam. In a housewarming, the first entry may be central. Agree on the custom before comparing times.',
        'తెలుగు పెళ్లిలో జీలకర్ర బెల్లం పెట్టే ఘట్టానికి, గృహప్రవేశంలో ఇంట్లోకి అడుగుపెట్టే క్షణానికి ప్రాధాన్యం ఇవ్వవచ్చు. సమయాలు పోల్చే ముందు ఆచారాన్ని నిర్ణయించుకోండి.',
      ),
    ],
    [
      p('Work back from the venue', 'వేదికను దృష్టిలో ఉంచుకోండి'),
      p(
        'Give the event location, possible dates and travel constraints. Sunrise and daylight intervals vary by city. Once a window is chosen, allow time for older guests to arrive and for the preparations leading up to the rite.',
        'కార్యక్రమం జరిగే ఊరు, వీలైన తేదీలు, ప్రయాణ పరిమితులు తెలియజేయండి. ఊరిని బట్టి సూర్యోదయం మారుతుంది. పెద్దలు చేరుకోవడానికి, కార్యక్రమానికి ముందు ఏర్పాట్లకు తగిన సమయం ఉంచండి.',
      ),
    ],
  ),
  article(
    'vastu-basics',
    3,
    9,
    p('A first look at Vastu Shastra', 'వాస్తు శాస్త్రానికి పరిచయం'),
    p(
      'A sketch of your home can be a useful place to begin a discussion of direction and space.',
      'దిక్కులు, స్థలం గురించి చర్చించడానికి మీ ఇంటి నమూనాతో ప్రారంభించవచ్చు.',
    ),
    [
      p('Walk the plan', 'నమూనాను పరిశీలించండి'),
      p(
        'Mark north, windows and entrances. Trace the route from the front door to the kitchen. Note where people gather, where shoes are left and where a door blocks movement. This gives a Vastu discussion a practical starting point.',
        'ఉత్తర దిక్కు, కిటికీలు, ద్వారాలు గుర్తించండి. ప్రధాన ద్వారం నుంచి వంటగది వరకు దారి గీయండి. అందరూ ఎక్కడ కూర్చుంటారు, చెప్పులు ఎక్కడ వదులుతారు, ఎక్కడ తలుపు అడ్డొస్తుందో గమనించండి. వీటితో వాస్తు చర్చ ప్రారంభించవచ్చు.',
      ),
    ],
    [
      p('Keep safety in view', 'భద్రత ముఖ్యం'),
      p(
        'Compare customary preferences with sunlight, ventilation and accessibility. Try reversible furniture changes first. A qualified building professional should review any proposal to alter walls, wiring or plumbing.',
        'సంప్రదాయాలతో పాటు వెలుతురు, గాలి, రాకపోకలు పరిశీలించండి. ముందు సామగ్రి అమరిక మార్చి చూడండి. గోడలు, విద్యుత్ తీగలు, నీటి పైపుల మార్పులను నిర్మాణ నిపుణులతో పరిశీలించాలి.',
      ),
    ],
  ),
  article(
    'reading-panchangam',
    2,
    0,
    p('How to read a Panchangam', 'పంచాంగం ఎలా చదవాలి?'),
    p(
      'Begin with the place and date printed above the calendar. A Hyderabad entry uses local sunrise.',
      'ముందుగా పంచాంగంలో ప్రదేశం, తేదీ చూడండి. హైదరాబాద్ వివరాలకు స్థానిక సూర్యోదయం ఆధారం.',
    ),
    [
      p('The five limbs', 'ఐదు అంగాలు'),
      p(
        'Vara is the weekday. Tithi measures the angular distance from the Sun to the Moon in steps of 12 degrees. Karana is half a Tithi. Nakshatra follows the Moon’s position, while Yoga uses the sum of the two sidereal longitudes.',
        'వారం రోజు పేరు తెలుపుతుంది. సూర్యచంద్రుల మధ్య కోణం ప్రతి 12 డిగ్రీలు పెరిగితే ఒక తిథి పూర్తవుతుంది. అర్ధ తిథి కరణం. చంద్రుని స్థానం నక్షత్రాన్ని, సూర్యచంద్రుల నిరయన రేఖాంశాల మొత్తం యోగాన్ని తెలుపుతాయి.',
      ),
    ],
    [
      p('Read the time label', 'సమయం గమనించండి'),
      p(
        'A Tithi may change after sunrise. A calendar giving the value at dawn and another listing an end time can both be correct. Check which convention a calendar uses before choosing a ceremony time.',
        'సూర్యోదయం తర్వాత తిథి మారవచ్చు. ఒక పంచాంగం ఉదయపు తిథి, మరొకటి అది ముగిసే సమయం చూపవచ్చు. రెండూ సరైనవే కావచ్చు. ముహూర్తానికి ముందు ఏ పద్ధతో తెలుసుకోండి.',
      ),
    ],
  ),
  article(
    'preparing-for-consultation',
    3,
    4,
    p('Preparing for an astrology consultation', 'జ్యోతిష్య సంప్రదింపులకు సన్నాహాలు'),
    p(
      'A few notes made before your visit can leave more time for the questions you care about.',
      'ముందుగా కొన్ని విషయాలు రాసుకుంటే మీకు ముఖ్యమైన ప్రశ్నలకు ఎక్కువ సమయం ఉంటుంది.',
    ),
    [
      p('Record what you know', 'తెలిసిన వివరాలు రాసుకోండి'),
      p(
        'Note your birth date, place and local time. Write down where the time came from. A family recollection of early morning carries a different degree of certainty from a recorded time. Leave gaps where details are unknown.',
        'జన్మ తేదీ, ప్రదేశం, స్థానిక సమయం రాయండి. సమయం ఎలా తెలిసిందో గుర్తు పెట్టుకోండి. ఇంట్లో వారు తెల్లవారుజామున అని గుర్తు చేసుకోవడానికి, నమోదు చేసిన సమయానికి తేడా ఉంటుంది. తెలియని వివరాలు ఖాళీగా ఉంచండి.',
      ),
    ],
    [
      p('Bring one decision into focus', 'ఒక నిర్ణయంపై దృష్టి'),
      p(
        'Write the choice in a sentence and list two practical constraints. Before leaving, summarise what you understood in your own words and ask about anything unclear. Take time afterwards to decide what is useful.',
        'మీ నిర్ణయాన్ని ఒక వాక్యంలో రాసి రెండు ఆచరణాత్మక పరిమితులు జోడించండి. వెళ్లే ముందు అర్థమైన విషయాలు మీ మాటల్లో చెప్పి సందేహాలు అడగండి. తర్వాత ఏది ఉపయోగమో తీరికగా ఆలోచించండి.',
      ),
    ],
  ),
]
export type Article = (typeof articles)[number]
