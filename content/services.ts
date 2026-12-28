import { pair as p, type Pair } from '@/lib/business'
function service(
  slug: string,
  name: Pair,
  summary: Pair,
  context: Pair,
  topics: Pair,
  bring: Pair,
  question: Pair,
  answer: Pair,
  related: number[],
) {
  return { slug, name, summary, context, topics, bring, question, answer, related }
}
export const services = [
  service(
    'vedic-astrology',
    p('Vedic Astrology & Horoscope Reading', 'వేద జ్యోతిష్యం మరియు జాతక పరిశీలన'),
    p(
      'Explore questions about your life through a traditional reading of your birth chart.',
      'జన్మ జాతకాన్ని పరిశీలిస్తూ మీ జీవితానికి సంబంధించిన ప్రశ్నలను చర్చించండి.',
    ),
    p(
      'Jyotisha considers the rising sign, the Moon and planetary periods together. Their different perspectives can open a conversation about recurring patterns.',
      'జ్యోతిష్యంలో లగ్నం, చంద్రుని స్థానం, గ్రహ దశలను కలిపి పరిశీలిస్తారు. జీవితంలో మళ్లీ మళ్లీ ఎదురయ్యే పరిస్థితుల గురించి చర్చించడానికి ఇవి ఆధారం.',
    ),
    p(
      'Your birth details and the rising sign|The Moon sign and birth star|How the twelve houses relate to everyday life|Planetary positions and their traditional meanings|Dasha periods and current transits|Questions about the choices you face now',
      'జన్మ వివరాలు, లగ్నం|జన్మ రాశి, నక్షత్రం|రోజువారీ జీవితంలో పన్నెండు భావాల ప్రాధాన్యం|గ్రహ స్థానాలు, సంప్రదాయ అర్థాలు|దశలు, ప్రస్తుత గోచారం|ప్రస్తుత నిర్ణయాలపై మీ సందేహాలు',
    ),
    p('Choose one decision to start with.', 'ముందుగా ఒక ముఖ్య నిర్ణయాన్ని ఎంచుకోండి.'),
    p('Do I need an existing chart?', 'జాతక చక్రం ఇప్పటికే ఉండాలా?'),
    p(
      'Birth details are a useful starting point. Bring a previous chart if you would like to compare readings.',
      'జన్మ వివరాలతో ప్రారంభించవచ్చు. పోల్చి చూడాలనుకుంటే పాత జాతకం తీసుకురండి.',
    ),
    [1, 13],
  ),
  service(
    'kundali',
    p('Kundali and Birth Chart Analysis', 'జన్మ కుండలి విశ్లేషణ'),
    p(
      'Learn how the houses, signs and planetary placements in your Kundali fit together.',
      'కుండలిలో భావాలు, రాశులు, గ్రహ స్థానాల మధ్య సంబంధాన్ని తెలుసుకోండి.',
    ),
    p(
      'The Lagna, or rising sign, marks the first house of the birth chart. Two people born on the same day can have different ascendants and different chart readings.',
      'లగ్నం నుంచి భావాల గణన మొదలవుతుంది. ఒకే రోజు పుట్టిన ఇద్దరికి వేర్వేరు లగ్నాలు, జాతక విశేషాలు ఉండవచ్చు.',
    ),
    p('Ascendant and houses|Moon sign|Planetary periods', 'లగ్నం, భావాలు|చంద్ర రాశి|గ్రహ దశలు'),
    p('Bring any birth record that notes the time.', 'జన్మ సమయం నమోదైన పత్రం ఉంటే తీసుకురండి.'),
    p('What if my birth time is approximate?', 'జన్మ సమయం సుమారుగా తెలిస్తే?'),
    p(
      'Share the range you know. Ask which parts of the chart might change within it.',
      'మీకు తెలిసిన సమయ పరిధిని చెప్పండి. ఆ వ్యవధిలో జాతకంలో ఏయే అంశాలు మారవచ్చో అడగండి.',
    ),
    [0, 11],
  ),
  service(
    'marriage-compatibility',
    p('Marriage Compatibility & Guidance', 'వివాహ పొంతన మరియు వివాహ సంబంధిత సూచనలు'),
    p(
      'Discuss Kundali matching and the questions that matter to both partners before marriage.',
      'వివాహానికి ముందు జాతక పొంతనతో పాటు ఇద్దరికీ ముఖ్యమైన విషయాలను చర్చించండి.',
    ),
    p(
      'In traditional matching, birth stars are compared across several kootas. Families may give different weight to each factor. Both partners’ wishes and consent come first.',
      'సంప్రదాయంలో జన్మ నక్షత్రాల ఆధారంగా అనేక కూటాలను పోలుస్తారు. కుటుంబాల ఆచారాలను బట్టి వాటి ప్రాధాన్యం మారవచ్చు. ఇద్దరి అభిప్రాయం, సమ్మతి ప్రధానం.',
    ),
    p(
      'Comparing both birth charts with consent|Birth stars and traditional matching criteria|What a matching score can and cannot tell you|Questions about Kuja Dosha|Concerns about delays or a proposed match|Expectations to discuss together before marriage',
      'ఇద్దరి అనుమతితో జాతకాల పోలిక|జన్మ నక్షత్రాలు, సంప్రదాయ పొంతన పద్ధతులు|పొంతన గుణాల అర్థం, పరిమితులు|కుజ దోషంపై సందేహాలు|వివాహ జాప్యం లేదా సంబంధంపై ఆందోళనలు|వివాహానికి ముందు చర్చించాల్సిన పరస్పర అంచనాలు',
    ),
    p(
      'Use both partners’ birth details only with permission.',
      'ఇద్దరి అనుమతితోనే వారి జన్మ వివరాలు తీసుకురండి.',
    ),
    p('Can a score decide a marriage?', 'గుణాల సంఖ్యతో వివాహం నిర్ణయించవచ్చా?'),
    p(
      'No. Discuss values, respect, safety and everyday plans together regardless of any chart comparison.',
      'లేదు. జాతక పొంతన ఎలా ఉన్నా విలువలు, గౌరవం, భద్రత, భవిష్యత్ ప్రణాళికల గురించి కలిసి మాట్లాడుకోండి.',
    ),
    [3, 10],
  ),
  service(
    'relationships',
    p('Love and Marriage Guidance', 'ప్రేమ, వివాహ మార్గదర్శనం'),
    p(
      'Discuss marriage delays, family concerns about your choice of partner or challenges in your relationship.',
      'వివాహంలో ఆలస్యం, కుటుంబ సభ్యుల అభిప్రాయాలు, బంధంలో ఎదురయ్యే ఇబ్బందుల గురించి చర్చించండి.',
    ),
    p(
      'Venus and the seventh house often frame a traditional discussion of partnership. Your own experience gives those symbols meaning.',
      'భాగస్వామ్యం గురించి చర్చించేటప్పుడు శుక్రుడిని, సప్తమ భావాన్ని పరిశీలిస్తారు. మీ అనుభవాల ఆధారంగా వాటిని అర్థం చేసుకోవచ్చు.',
    ),
    p('Communication|Personal boundaries|Commitment', 'సంభాషణ|వ్యక్తిగత హద్దులు|నిబద్ధత'),
    p(
      'Think of a recurring situation you want to understand.',
      'తరచూ ఎదురయ్యే ఒక సందర్భాన్ని గుర్తు చేసుకోండి.',
    ),
    p('Can I come on my own?', 'నేను ఒక్కరినే రావచ్చా?'),
    p(
      'You can discuss your own choices without sharing another person’s private details.',
      'ఇతరుల వ్యక్తిగత వివరాలు పంచుకోకుండా మీ నిర్ణయాల గురించి మాట్లాడవచ్చు.',
    ),
    [2, 6],
  ),
  service(
    'career',
    p('Career, Business & Financial Guidance', 'ఉద్యోగం, వ్యాపారం మరియు ఆర్థిక పరిస్థితులపై మార్గదర్శనం'),
    p(
      'Discuss a difficult job search, a career change or challenges at work through a Vedic birth chart reading.',
      'ఉద్యోగ అన్వేషణ, వృత్తి మార్పు, కార్యాలయంలో సవాళ్ల గురించి చర్చించండి.',
    ),
    p(
      'In Vedic astrology, the tenth house relates to work and public responsibilities. Your consultation can focus on how these themes relate to your interests and the roles you are considering.',
      'దశమ భావం వృత్తి, సామాజిక బాధ్యతలను సూచిస్తుందని సంప్రదాయం. మీ ఆసక్తులతో కలిపి పరిశీలిస్తే మార్గదర్శకులను అడగాల్సిన ప్రశ్నలు స్పష్టమవుతాయి.',
    ),
    p(
      'Questions about finding a job|Interviews, promotions and changes at work|Comparing employment and self-employment|Business partnerships and responsibilities|Concerns about income and expenses|How career-related houses are read together',
      'ఉద్యోగ అన్వేషణపై ప్రశ్నలు|ఇంటర్వ్యూలు, పదోన్నతులు, ఉద్యోగంలో మార్పులు|ఉద్యోగం, స్వయం ఉపాధి మధ్య ఎంపిక|వ్యాపార భాగస్వామ్యం, బాధ్యతలు|ఆదాయం, ఖర్చుల గురించి ఆందోళనలు|వృత్తికి సంబంధించిన భావాల సమగ్ర పరిశీలన',
    ),
    p('List the alternatives you are weighing.', 'మీరు పరిశీలిస్తున్న అవకాశాల జాబితా తెచ్చుకోండి.'),
    p('Will the reading predict a job offer?', 'ఉద్యోగం ఎప్పుడు వస్తుందో తెలుస్తుందా?'),
    p(
      'An offer cannot be promised. Use the discussion alongside training, applications and practical advice.',
      'ఉద్యోగానికి హామీ ఇవ్వలేం. శిక్షణ, దరఖాస్తులు, నిపుణుల సూచనలకు తోడుగా ఈ చర్చను ఉపయోగించుకోండి.',
    ),
    [5, 0],
  ),
  service(
    'business',
    p('Business Astrology', 'వ్యాపార జ్యోతిష్యం'),
    p(
      'Bring a traditional perspective to a new venture, partnership or change of direction.',
      'కొత్త వ్యాపారం, భాగస్వామ్యం లేదా మార్పును సంప్రదాయ కోణంలో పరిశీలించండి.',
    ),
    p(
      'A business reading considers the seventh house of partnerships and the tenth house of work. You can ask about choosing a partner or planning a launch.',
      'భాగస్వామ్యాన్ని సూచించే సప్తమ భావాన్ని, వృత్తికి సంబంధించిన దశమ భావాన్ని ముహూర్త సంప్రదాయాలతో కలిపి పరిశీలించవచ్చు.',
    ),
    p(
      'Launch plans|Roles and partners|Timing preferences',
      'ప్రారంభ ప్రణాళిక|భాగస్వాముల పాత్రలు|అనువైన సమయాలు',
    ),
    p(
      'Describe the venture without sharing confidential records.',
      'రహస్య పత్రాలు పంచుకోకుండా వ్యాపారం గురించి చెప్పండి.',
    ),
    p('Should I sign a contract based on a reading?', 'జాతకం ఆధారంగా ఒప్పందం చేసుకోవాలా?'),
    p(
      'Have contracts reviewed by a qualified professional and assess commercial risks independently.',
      'అర్హులైన నిపుణులతో ఒప్పందం పరిశీలించుకొని వ్యాపార నష్టభయాన్ని స్వతంత్రంగా అంచనా వేయండి.',
    ),
    [7, 10],
  ),
  service(
    'family',
    p('Family Astrology', 'కుటుంబ జ్యోతిష్యం'),
    p(
      'Explore family traditions, responsibilities and changes at home.',
      'కుటుంబ సంప్రదాయాలు, బాధ్యతలు, ఇంట్లో మార్పుల గురించి చర్చించండి.',
    ),
    p(
      'The second and fourth houses are associated with family life and home. These themes can prompt reflection on how different generations share responsibilities.',
      'ద్వితీయ, చతుర్థ భావాలకు కుటుంబం, ఇంటితో సంబంధం ఉందని భావిస్తారు. తరాల మధ్య బాధ్యతల పంపకం గురించి ఆలోచించవచ్చు.',
    ),
    p('Household transitions|Shared duties|Family customs', 'ఇంట్లో మార్పులు|ఉమ్మడి బాధ్యతలు|కుటుంబ ఆచారాలు'),
    p('Consider which responsibilities are changing for you.', 'మీ బాధ్యతల్లో వస్తున్న మార్పులను గుర్తించండి.'),
    p('Must the whole family attend?', 'కుటుంబమంతా రావాలా?'),
    p(
      'You can begin with your perspective. Discuss who will attend when arranging the meeting.',
      'మీ దృక్కోణంతో ప్రారంభించవచ్చు. ఎవరెవరు వస్తారో సమయం నిర్ణయించేటప్పుడు చర్చించండి.',
    ),
    [3, 9],
  ),
  service(
    'financial',
    p('Financial Astrology', 'ఆర్థిక జ్యోతిష్యం'),
    p(
      'Reflect on your attitudes toward resources, spending and long-term priorities.',
      'వనరులు, ఖర్చులు, దీర్ఘకాలిక ప్రాధాన్యాల పట్ల మీ వైఖరిని పరిశీలించండి.',
    ),
    p(
      'Traditionally, the second house represents accumulated resources and the eleventh relates to gains. Treat these as prompts for reflection only.',
      'ద్వితీయ భావం కూడబెట్టిన సంపదను, ఏకాదశ భావం లాభాలను సూచిస్తాయని సంప్రదాయం. వీటిని ఆలోచనకు మాత్రమే ఉపయోగించండి.',
    ),
    p('Habits|Personal priorities|Shared responsibilities', 'అలవాట్లు|వ్యక్తిగత ప్రాధాన్యాలు|ఉమ్మడి బాధ్యతలు'),
    p(
      'Leave account numbers and financial documents at home.',
      'ఖాతా సంఖ్యలు, ఆర్థిక పత్రాలు తీసుకురావద్దు.',
    ),
    p('Can this guide investments?', 'పెట్టుబడులకు ఇది సలహా ఇస్తుందా?'),
    p(
      'No. Consult a regulated financial adviser for investment decisions. Returns cannot be predicted here.',
      'లేదు. పెట్టుబడులకు గుర్తింపు పొందిన ఆర్థిక సలహాదారును సంప్రదించండి. రాబడిని ఇక్కడ అంచనా వేయలేం.',
    ),
    [5, 4],
  ),
  service(
    'numerology',
    p('Numerology', 'సంఖ్యా శాస్త్రం'),
    p(
      'Discover traditional symbolic associations of names and birth dates.',
      'పేరు, జన్మ తేదీలోని సంఖ్యలకు సంప్రదాయం ఆపాదించే అర్థాలను తెలుసుకోండి.',
    ),
    p(
      'Number systems assign values to letters or reduce dates to a single digit. Results depend on the alphabet and convention used.',
      'అక్షరాలకు విలువలు కేటాయించడం లేదా తేదీలోని అంకెలను కలిపి ఒక అంకెకు కుదించడం వేర్వేరు పద్ధతులు. లిపి, పద్ధతిని బట్టి ఫలితం మారుతుంది.',
    ),
    p('Date reduction|Name spelling|Number symbolism', 'తేదీ అంకెల మొత్తం|పేరు రాసే విధానం|సంఖ్యల అర్థాలు'),
    p('Note the spellings you actually use.', 'మీరు పేరు రాసే విధానాలను గుర్తుంచుకోండి.'),
    p('Is a name change required?', 'పేరు మార్చుకోవాలా?'),
    p(
      'No. Keep personal, family and legal considerations in mind when choosing a name.',
      'అవసరం లేదు. వ్యక్తిగత, కుటుంబ, చట్టపరమైన అంశాలను పరిగణనలోకి తీసుకోండి.',
    ),
    [0, 13],
  ),
  service(
    'vastu',
    p('Vastu Consultation', 'వాస్తు శాస్త్ర సంప్రదింపులు'),
    p(
      'Discuss plot selection, room layouts and construction delays with reference to traditional Vastu principles.',
      'స్థల ఎంపిక, గదుల అమరిక, నిర్మాణంలో జాప్యం గురించి వాస్తు దృష్టితో చర్చించండి.',
    ),
    p(
      'Vastu traditions use directions and a planning grid to think about entrances, open space and room functions. Local climate and daily use also matter.',
      'వాస్తులో దిక్కులు, వాస్తుపురుష మండలం ఆధారంగా ద్వారాలు, ఖాళీ స్థలం, గదుల ఉపయోగాన్ని పరిశీలిస్తారు. స్థానిక వాతావరణం, రోజువారీ అవసరాలూ ముఖ్యం.',
    ),
    p(
      'Plot orientation and directions|Entrances and the approach to your home|Room placement on an existing floor plan|Kitchen and prayer spaces|Questions before building or renovating|Simple adjustments within your existing layout',
      'స్థలం, దిక్కుల పరిశీలన|ఇంటి ప్రవేశ మార్గం, ప్రధాన ద్వారం|అందుబాటులో ఉన్న ప్లాన్‌లో గదుల అమరిక|వంటగది, పూజా స్థలం|నిర్మాణం లేదా మార్పులకు ముందు సందేహాలు|ప్రస్తుత అమరికలో సాధ్యమైన చిన్న మార్పులు',
    ),
    p(
      'Bring a simple floor sketch with north marked. Omit address details.',
      'ఉత్తర దిక్కు చూపే ఇంటి నమూనా చాలు. చిరునామా అవసరం లేదు.',
    ),
    p('Should I make structural changes?', 'నిర్మాణంలో మార్పులు చేయాలా?'),
    p(
      'Consult a licensed architect or engineer before any change involving safety or structure.',
      'నిర్మాణం, భద్రతకు సంబంధించిన మార్పులకు ముందు అర్హత గల ఆర్కిటెక్ట్ లేదా ఇంజనీర్\u200cను సంప్రదించండి.',
    ),
    [10, 6],
  ),
  service(
    'muhurtham',
    p('Muhurtham Selection', 'ముహూర్త నిర్ణయం'),
    p(
      'Consider traditional timings for weddings, housewarmings and new beginnings.',
      'వివాహం, గృహప్రవేశం, కొత్త ప్రారంభాలకు సంప్రదాయ సమయాలను పరిశీలించండి.',
    ),
    p(
      'A Muhurtham is a time chosen for a particular rite. Local sunrise, Tithi, Nakshatra and family custom all shape the choice.',
      'ఒక నిర్దిష్ట కార్యానికి ఎంచుకునే సమయమే ముహూర్తం. స్థానిక సూర్యోదయం, తిథి, నక్షత్రం, కుటుంబ ఆచారం అన్నీ పరిగణనలోకి వస్తాయి.',
    ),
    p('Ceremony type|Event location|Possible dates', 'కార్యక్రమం|వేదిక ఉన్న ఊరు|వీలైన తేదీలు'),
    p(
      'Share the event location, possible dates and any restrictions at the venue.',
      'నగరం, వీలైన తేదీలు, వేదిక సమయాలు తెలియజేయండి.',
    ),
    p('Does the event city matter?', 'కార్యక్రమం జరిగే ఊరు ముఖ్యమా?'),
    p(
      'Yes. Sunrise varies by place, so share the actual event location before comparing times.',
      'అవును. సూర్యోదయం ప్రదేశాన్ని బట్టి మారుతుంది. సమయాలు పోల్చే ముందు ఊరు చెప్పండి.',
    ),
    [2, 9],
  ),
  service(
    'graha-dosha',
    p('Graha Dosha Nivarana', 'గ్రహ దోష నివారణ'),
    p(
      'Ask what a particular planetary combination means in the context of your full birth chart.',
      'మీరు విన్న గ్రహ యోగం గురించి మొత్తం జాతకం ఆధారంగా తెలుసుకోండి.',
    ),
    p(
      'Different lineages interpret the same placement differently. A reading can examine how a rule is applied and when exceptions are considered.',
      'ఒకే గ్రహ స్థానాన్ని వేర్వేరు సంప్రదాయాల్లో వేర్వేరుగా అర్థం చేసుకుంటారు. నియమం ఎలా వర్తిస్తుంది, మినహాయింపులు ఏమిటి అని చర్చించవచ్చు.',
    ),
    p(
      'Which planetary placement raised your concern|How the whole chart affects its meaning|Traditional reasons for suggesting a remedy|Navagraha prayers and their significance|Remedies that fit your family’s customs|Which practices are optional and what they involve',
      'మీ సందేహానికి కారణమైన గ్రహ స్థానం|సమగ్ర జాతక పరిశీలనలో దాని అర్థం|పరిహారం సూచించడానికి సంప్రదాయ కారణాలు|నవగ్రహ ప్రార్థనల ప్రాధాన్యం|మీ కుటుంబ ఆచారాలకు అనువైన పరిహారాలు|ఐచ్ఛిక పద్ధతులు, వాటికి అవసరమైన ఏర్పాట్లు',
    ),
    p(
      'Bring the chart or term you have questions about.',
      'మీకు సందేహం ఉన్న జాతకం లేదా పదం వివరాలు తెచ్చుకోండి.',
    ),
    p('Does a Dosha mean harm is certain?', 'దోషం ఉంటే హాని తప్పదా?'),
    p(
      'No single placement determines your future. Take time to ask questions without fear or pressure.',
      'ఒక గ్రహ స్థానం మీ భవిష్యత్తును నిర్ణయించదు. భయం, ఒత్తిడి లేకుండా ప్రశ్నలు అడగండి.',
    ),
    [1, 12],
  ),
  service(
    'spiritual-remedies',
    p('Spiritual Pujas & Remedies', 'ఆధ్యాత్మిక పూజలు మరియు దోష పరిహార సూచనలు'),
    p(
      'Explore devotional practices that fit your beliefs and daily routine.',
      'మీ నమ్మకాలకు, దినచర్యకు సరిపోయే ఆధ్యాత్మిక పద్ధతులను తెలుసుకోండి.',
    ),
    p(
      'Prayer, charity and quiet reflection have different meanings across households. You can discuss their significance and decide what feels appropriate.',
      'ప్రార్థన, దానం, ధ్యానానికి కుటుంబ సంప్రదాయాన్ని బట్టి వేర్వేరు అర్థాలుంటాయి. వాటి ప్రాధాన్యం తెలుసుకొని మీకు అనువైనది నిర్ణయించుకోండి.',
    ),
    p(
      'The purpose of a suggested puja|How family traditions shape a practice|Prayers and simple devotional routines|Customary offerings and charity|What to prepare for a temple visit|Choosing optional practices that fit your circumstances',
      'సూచించిన పూజ ఉద్దేశం|పూజా విధానంలో కుటుంబ సంప్రదాయాల పాత్ర|ప్రార్థనలు, రోజువారీ పూజలు|సంప్రదాయ సమర్పణలు, దానధర్మాలు|ఆలయ దర్శనానికి అవసరమైన ఏర్పాట్లు|మీ పరిస్థితికి సరిపోయే ఆచారాల ఎంపిక',
    ),
    p('Mention any customs you already follow.', 'మీరు పాటిస్తున్న ఆచారాలు చెప్పండి.'),
    p('Are remedies compulsory?', 'పరిహారాలు తప్పనిసరా?'),
    p(
      'They are optional spiritual practices. They cannot replace medical treatment or guarantee a result.',
      'అవి పూర్తిగా మీ ఇష్టం. వైద్య చికిత్సకు ప్రత్యామ్నాయం కావు. ఫలితానికి హామీ లేదు.',
    ),
    [11, 0],
  ),
  service(
    'personal-horoscope',
    p('Personalised Horoscope Reading', 'వ్యక్తిగత జాతక పరిశీలన'),
    p(
      'Look beyond a general sign description with a reading focused on your own questions.',
      'సాధారణ రాశి వివరణకు మించి మీ ప్రశ్నలపై దృష్టి పెట్టే జాతక పరిశీలన.',
    ),
    p(
      'A personal reading can compare transits with the birth chart and the traditional sequence of planetary periods called Dashas.',
      'వ్యక్తిగత జాతకంలో గోచారాన్ని జన్మ కుండలితో, గ్రహ దశల క్రమంతో పోల్చి చూస్తారు.',
    ),
    p('Personal themes|Transits|Plans for the year', 'వ్యక్తిగత అంశాలు|గోచారం|ఏడాది ప్రణాళికలు'),
    p(
      'Pick a period or a change you would like to discuss.',
      'మీరు చర్చించాలనుకునే కాలం లేదా మార్పును ఎంచుకోండి.',
    ),
    p('Is this the same as a daily horoscope?', 'ఇది రోజువారీ రాశి ఫలాల వంటిదేనా?'),
    p(
      'A general column addresses everyone under one sign. A personal reading considers your birth details and situation.',
      'సాధారణ రాశి ఫలాలు ఒక రాశి వారందరికీ వర్తించేలా రాస్తారు. వ్యక్తిగత పరిశీలనలో మీ జన్మ వివరాలు, పరిస్థితి పరిగణనలోకి తీసుకుంటారు.',
    ),
    [1, 4],
  ),
  service(
    'palmistry',
    p('Palmistry', 'హస్త సాముద్రికం'),
    p('Learn how a palm is read in Hasta Samudrikam.', 'హస్త సాముద్రికంలో అరచేతిని ఎలా పరిశీలిస్తారో తెలుసుకోండి.'),
    p(
      'A reading considers both hands, including the shape of the palm, the mounts and the lines. You can ask how the different features are interpreted together.',
      'అరచేతి ఆకారం, పర్వతాలు, రేఖలను రెండు చేతుల్లో పరిశీలిస్తారు. వాటిని కలిపి ఎలా అర్థం చేసుకుంటారో అడగవచ్చు.',
    ),
    p(
      'The shape of the palm and fingers|Differences between the two palms|Traditional readings of the heart line|The head line and approaches to decisions|The fate line and questions about work|How the lines and mounts are read together',
      'అరచేతి ఆకారం, వేళ్ల అమరిక|రెండు అరచేతుల్లో కనిపించే తేడాలు|హృదయ రేఖకు సంప్రదాయ వివరణ|బుద్ధి రేఖ, నిర్ణయాలు తీసుకునే విధానం|భాగ్య రేఖ, వృత్తిపై ప్రశ్నలు|రేఖలు, పర్వతాల సమగ్ర పరిశీలన',
    ),
    p('You can show your hands during the visit.', 'సంప్రదింపులో మీ అరచేతులు చూపించవచ్చు.'),
    p('Do I need my birth chart?', 'జాతకం అవసరమా?'),
    p('No. You can request a palm reading on its own.', 'లేదు. కేవలం హస్త సాముద్రికం కోసం కూడా రావచ్చు.'),
    [0, 1],
  ),
  service(
    'thumb-impression',
    p('Thumb Impression Astrology', 'బొటనవేలి ముద్ర ఆధారిత జ్యోతిష్యం'),
    p(
      'Explore a traditional reading of the patterns on your thumb.',
      'బొటనవేలి ముద్రలోని ఆకృతుల గురించి తెలుసుకోండి.',
    ),
    p(
      'The practitioner examines the thumb in person and explains the patterns according to tradition. Keep your fingerprints private when making an appointment.',
      'ప్రత్యక్షంగా బొటనవేలిని పరిశీలించి ఆకృతులకు సంప్రదాయ వివరణ ఇస్తారు. బుకింగ్ కోసం వేలిముద్రలు పంపకండి.',
    ),
    p(
      'How the thumb is examined in person|Recognising the main ridge pattern|Loops and whorls in traditional readings|How a thumb reading differs from palmistry|Options when your birth time is uncertain|Questions you would like to explore in the reading',
      'ప్రత్యక్షంగా బొటనవేలిని పరిశీలించే విధానం|ముద్రలో ప్రధాన రేఖల ఆకృతి|సంప్రదాయ పద్ధతుల్లో వలయాలు, సుడులు|హస్త సాముద్రికంతో తేడాలు|జన్మ సమయం తెలియనప్పుడు అందుబాటులో ఉన్న మార్గాలు|పరిశీలనలో చర్చించాలనుకునే మీ ప్రశ్నలు',
    ),
    p('Please do not send a fingerprint online.', 'వేలిముద్రను ఆన్‌లైన్‌లో పంపకండి.'),
    p('Do I need to upload a thumb impression?', 'బొటనవేలి ముద్రను పంపాలా?'),
    p(
      'No. Only share your preferred appointment details.',
      'లేదు. అనువైన సమయం, సంప్రదింపు వివరాలు మాత్రమే పంపండి.',
    ),
    [0, 1],
  ),
  service(
    'childbirth',
    p('Childbirth & Family Planning Astrology', 'సంతాన సంబంధిత జ్యోతిష్య పరిశీలన'),
    p(
      'Discuss family planning and the traditional interpretation of Santhana Yogam.',
      'సంతాన యోగం, కుటుంబ ప్రణాళికపై సంప్రదాయ దృక్పథాన్ని తెలుసుకోండి.',
    ),
    p(
      'This is a spiritual conversation about family life. Please consult a qualified medical professional for fertility or pregnancy concerns.',
      'ఇది కుటుంబ జీవితం గురించి ఆధ్యాత్మిక చర్చ. సంతానోత్పత్తి లేదా గర్భధారణకు సంబంధించిన సమస్యలకు అర్హత కలిగిన వైద్యులను సంప్రదించండి.',
    ),
    p(
      'Your questions about starting a family|The traditional meaning of Santhana Yogam|The fifth house in a birth chart|The role of Jupiter in traditional interpretations|Family customs and optional prayers|Ways to approach family expectations together',
      'సంతానం గురించి మీ సందేహాలు|సంతాన యోగానికి సంప్రదాయ అర్థం|జాతకంలో పంచమ భావం|సంప్రదాయ పరిశీలనలో గురు గ్రహ పాత్ర|కుటుంబ ఆచారాలు, ఐచ్ఛిక ప్రార్థనలు|కుటుంబ అంచనాల గురించి కలిసి మాట్లాడే మార్గాలు',
    ),
    p('No medical records are needed.', 'వైద్య నివేదికలు అవసరం లేదు.'),
    p('Can a reading confirm pregnancy?', 'జాతకంతో గర్భధారణను నిర్ధారించవచ్చా?'),
    p('No. Only a medical test can confirm pregnancy.', 'లేదు. వైద్య పరీక్ష ద్వారానే నిర్ధారించవచ్చు.'),
    [0, 1],
  ),
  service(
    'dosha-analysis',
    p(
      'Kuja, Kala Sarpa, Rahu–Ketu & Pitru Dosha Analysis',
      'కుజ, కాలసర్ప, రాహు-కేతు మరియు పితృ దోషాల పరిశీలన',
    ),
    p(
      'Explore specific combinations in the context of your complete horoscope.',
      'మీ పూర్తి జాతకంలో ప్రత్యేక గ్రహ కలయికల గురించి తెలుసుకోండి.',
    ),
    p(
      'If you have heard a particular Dosha mentioned, bring the chart so you can discuss the interpretation and any exceptions.',
      'ఒక దోషం గురించి విన్నట్లయితే మీ జాతకంతో రండి. దాని వివరణ, మినహాయింపుల గురించి చర్చించవచ్చు.',
    ),
    p(
      'Kuja Dosha in marriage discussions|How Kala Sarpa combinations are identified|Rahu and Ketu in opposite houses|Traditional interpretations of Pitru Dosha|Exceptions and differences between traditions|What the rest of the chart adds to the reading',
      'వివాహ పరిశీలనలో కుజ దోషం|కాలసర్ప యోగాన్ని గుర్తించే విధానం|ఎదురెదురు భావాల్లో రాహు కేతువులు|పితృ దోషానికి సంప్రదాయ వివరణలు|మినహాయింపులు, సంప్రదాయాల మధ్య తేడాలు|మిగిలిన జాతకంతో కలిపి పరిశీలించే విధానం',
    ),
    p('Bring your existing chart if available.', 'ఉంటే మీ జాతకం తీసుకురండి.'),
    p('Is a remedy always required?', 'ప్రతి దోషానికీ పరిహారం అవసరమా?'),
    p(
      'No. You can ask for an explanation alone and decide whether any practice suits you.',
      'లేదు. కేవలం వివరణ తెలుసుకుని, మీకు అనువైన పద్ధతిని మీరు ఎంచుకోవచ్చు.',
    ),
    [0, 1],
  ),
]
export type Service = (typeof services)[number]

export const featuredSlugs = [
  'vedic-astrology',
  'palmistry',
  'thumb-impression',
  'marriage-compatibility',
  'childbirth',
  'career',
  'vastu',
  'dosha-analysis',
  'spiritual-remedies',
  'graha-dosha',
] as const
