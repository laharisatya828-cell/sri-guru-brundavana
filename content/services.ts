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
    p('Vedic Astrology Consultation', 'Veda Jyothishya Consultation'),
    p(
      'Explore questions about your life through a traditional reading of your birth chart.',
      'Mee jeevithamlo edurayye prashnalanu mee jathakam aadhaaramga charchinchandi.',
    ),
    p(
      'Jyotisha considers the rising sign, the Moon and planetary periods together. Their different perspectives can open a conversation about recurring patterns.',
      'Lagnam, Chandruni sthaanam, graha dashalanu kalipi choosthaaru. Malli malli edurayye paristhithula gurinchi maatlaadadaaniki ivi aadhaaram.',
    ),
    p(
      'Personal priorities|Family choices|Changes in work',
      'Mee praadhaanyathalu|Kutumba nirnayaalu|Panilo maarpulu',
    ),
    p(
      'Choose one decision to start with.',
      'Munduga meeru theesukovaalsina oka nirnayam gurinchi aalochinchandi.',
    ),
    p('Do I need an existing chart?', 'Mundugaane jathakam undaalaa?'),
    p(
      'Birth details are a useful starting point. Bring a previous chart if you would like to compare readings.',
      'Puttina vivaraalu unte chaalu. Polchi choodaali anukunte paatha jathakam theesukurandi.',
    ),
    [1, 13],
  ),
  service(
    'kundali',
    p('Kundali and Birth Chart Analysis', 'Janma Kundali Vishleshana'),
    p(
      'Learn how the houses, signs and planetary placements in your Kundali fit together.',
      'Mee kundalilo bhaavaalu, raashulu, graha sthaanaalu ela kalusthaayo telusukondi.',
    ),
    p(
      'The Lagna, or rising sign, marks the first house of the birth chart. Two people born on the same day can have different ascendants and different chart readings.',
      'Lagnam modati bhaavaanni soochisthundi. Oke roju puttina iddariki time, place batti lagnam maaravachu.',
    ),
    p(
      'Ascendant and houses|Moon sign|Planetary periods',
      'Lagnam, bhaavaalu|Chandra rashi|Graha dashalu',
    ),
    p(
      'Bring any birth record that notes the time.',
      'Puttina time unna record edaina unte theesukurandi.',
    ),
    p('What if my birth time is approximate?', 'Puttina time sarigga theliyakapothe?'),
    p(
      'Share the range you know. Ask which parts of the chart might change within it.',
      'Meeku thelisina time range cheppandi. Aa madhyalo chart lo emi maaravacho adagandi.',
    ),
    [0, 11],
  ),
  service(
    'marriage-compatibility',
    p('Marriage Compatibility', 'Pelli Ponthana'),
    p(
      'Discuss Kundali matching and the questions that matter to both partners before marriage.',
      'Pelli mundu iddariki mukhyamaina vishayaalu, jathaka ponthana gurinchi maatlaadandi.',
    ),
    p(
      'In traditional matching, birth stars are compared across several kootas. Families may give different weight to each factor. Both partners’ wishes and consent come first.',
      'Sampradaayamlo iddari janma nakshathraalanu veruveru kootaala prakaaram polusthaaru. Paddhathini batti vivarana maaravachu.',
    ),
    p(
      'Birth stars|Koota traditions|Shared expectations',
      'Janma nakshathraalu|Kootaala paddhathulu|Iddari anchanalu',
    ),
    p(
      'Use both partners’ birth details only with permission.',
      'Iddari anumathithone puttina vivaraalu theesukurandi.',
    ),
    p('Can a score decide a marriage?', 'Score batti pelli nirnayinchavachaa?'),
    p(
      'No. Discuss values, respect, safety and everyday plans together regardless of any chart comparison.',
      'Ledu. Score entha unna, iddari viluvalu, gouravam, bhadratha, rojuvaari jeevitham gurinchi kalisi maatlaadandi.',
    ),
    [3, 10],
  ),
  service(
    'relationships',
    p('Love and Marriage Guidance', 'Prema & Pelli Samasyalu'),
    p(
      'Discuss marriage delays, family concerns about your choice of partner or challenges in your relationship.',
      'Prema vivaahamlo aatankaalu, pelli aalasyam, daampathya jeevitham gurinchi maatlaadandi.',
    ),
    p(
      'Venus and the seventh house often frame a traditional discussion of partnership. Your own experience gives those symbols meaning.',
      'Bandhaala gurinchi charchinchetappudu Shukrudu, yedava bhaavam parisheelisthaaru. Mee anubhavaalu, iddari abhipraayaalu kooda mukhyam.',
    ),
    p(
      'Communication|Personal boundaries|Commitment',
      'Maatlaade vidhaanam|Vyaktigatha parimithulu|Nibaddhatha',
    ),
    p(
      'Think of a recurring situation you want to understand.',
      'Malli malli edurayye oka paristhithi gurinchi aalochinchandi.',
    ),
    p('Can I come on my own?', 'Nenu okkadine raavachaa?'),
    p(
      'You can discuss your own choices without sharing another person’s private details.',
      'Raavachu. Vere vaari personal details cheppakundaane mee nirnayaala gurinchi maatlaadavachu.',
    ),
    [2, 6],
  ),
  service(
    'career',
    p('Career Guidance', 'Udyogam & Career'),
    p(
      'Discuss a difficult job search, a career change or challenges at work through a Vedic birth chart reading.',
      'Udyogam raavadamlo aalasyam, career lo edugudala, office lo ibbandula gurinchi charchinchandi.',
    ),
    p(
      'In Vedic astrology, the tenth house relates to work and public responsibilities. Your consultation can focus on how these themes relate to your interests and the roles you are considering.',
      'Padava bhaavam pani, baadhyathalaku sambandhinchindi. Mee skills, chaduvu, avakaashaala gurinchi kooda maatlaadukovachu.',
    ),
    p('Study paths|Changing roles|Work preferences', 'Chaduvu|Job maarpu|Meeku nachina pani'),
    p('List the alternatives you are weighing.', 'Meeru parisheelisthunna options raasukurandi.'),
    p('Will the reading predict a job offer?', 'Job offer vasthundani cheppagalaraa?'),
    p(
      'An offer cannot be promised. Use the discussion alongside training, applications and practical advice.',
      'Offer guarantee cheyalemu. Training, applications, interview preparation tho paatu ee charchanu upayoginchukondi.',
    ),
    [5, 0],
  ),
  service(
    'business',
    p('Business Astrology', 'Vyaapaara Jyothishyam'),
    p(
      'Bring a traditional perspective to a new venture, partnership or change of direction.',
      'Kottha business, partnership leda vyaapaaramlo maarpu gurinchi maatlaadandi.',
    ),
    p(
      'A business reading considers the seventh house of partnerships and the tenth house of work. You can ask about choosing a partner or planning a launch.',
      'Bhaagaswaamyaalaku yedava bhaavam, paniki padava bhaavam ela sambandhisthaayo choosthaaru. Mee business plan kooda mukhyam.',
    ),
    p(
      'Launch plans|Roles and partners|Timing preferences',
      'Business praarambham|Partners, baadhyathalu|Anuvaina samayam',
    ),
    p(
      'Describe the venture without sharing confidential records.',
      'Rahasyamaina records ivvakunda mee business gurinchi cheppandi.',
    ),
    p(
      'Should I sign a contract based on a reading?',
      'Jathakam aadhaaramga contract sign cheyavachaa?',
    ),
    p(
      'Have contracts reviewed by a qualified professional and assess commercial risks independently.',
      'Munduga arhatha unna nipunuditho contract check cheyinchandi. Business risks ni vidiga parisheelinchandi.',
    ),
    [7, 10],
  ),
  service(
    'family',
    p('Family Astrology', 'Kutumba Shaanti'),
    p(
      'Explore family traditions, responsibilities and changes at home.',
      'Mee kutumba sampradaayaalu, baadhyathalu, intlo maarpula gurinchi charchinchandi.',
    ),
    p(
      'The second and fourth houses are associated with family life and home. These themes can prompt reflection on how different generations share responsibilities.',
      'Rendava, naalugava bhaavaalu kutumbam, intitho sambandham kaligi untaayi. Mee intlo maaruthunna paristhithula gurinchi maatlaadandi.',
    ),
    p(
      'Household transitions|Shared duties|Family customs',
      'Intlo maarpulu|Panchukune baadhyathalu|Kutumba aachaaraalu',
    ),
    p(
      'Consider which responsibilities are changing for you.',
      'Mee baadhyathallo emi maaruthondo aalochinchandi.',
    ),
    p('Must the whole family attend?', 'Andaram kalisi raavaalaa?'),
    p(
      'You can begin with your perspective. Discuss who will attend when arranging the meeting.',
      'Meeru okkare vachinaa paravaaledu. Evaru vasthunnaaro appointment appudu cheppandi.',
    ),
    [3, 9],
  ),
  service(
    'financial',
    p('Financial Astrology', 'Aarthika Jyothishyam'),
    p(
      'Reflect on your attitudes toward resources, spending and long-term priorities.',
      'Dabbu, kharchulu, deerghakaalika goals gurinchi mee alavaatlu parisheelinchandi.',
    ),
    p(
      'Traditionally, the second house represents accumulated resources and the eleventh relates to gains. Treat these as prompts for reflection only.',
      'Sampradaayamlo rendava bhaavam daachina sampadanu, padakondava bhaavam laabhaalanu soochisthaayi.',
    ),
    p(
      'Habits|Personal priorities|Shared responsibilities',
      'Alavaatlu|Mee praadhaanyathalu|Ummadi baadhyathalu',
    ),
    p(
      'Leave account numbers and financial documents at home.',
      'Account numbers, financial documents theesukuraavaddu.',
    ),
    p('Can this guide investments?', 'Investments ki ee salahaa saripothundaa?'),
    p(
      'No. Consult a regulated financial adviser for investment decisions. Returns cannot be predicted here.',
      'Ledu. Investment nirnayaalaku registered financial adviser ni sampradinchandi.',
    ),
    [5, 4],
  ),
  service(
    'numerology',
    p('Numerology', 'Anka Shaasthram'),
    p(
      'Discover traditional symbolic associations of names and birth dates.',
      'Mee peru, puttina date ki sampradaayamlo sankhyalatho unna sambandham telusukondi.',
    ),
    p(
      'Number systems assign values to letters or reduce dates to a single digit. Results depend on the alphabet and convention used.',
      'Oko paddhathilo aksharaalaku sankhyalu isthaaru leda date loni ankelanu kaluputhaaru. Paddhathini batti phalitham maaravachu.',
    ),
    p(
      'Date reduction|Name spelling|Number symbolism',
      'Date lekkalu|Peru spelling|Sankhyala arthaalu',
    ),
    p('Note the spellings you actually use.', 'Meeru vaade spelling raasukurandi.'),
    p('Is a name change required?', 'Peru maarchukovaalaa?'),
    p(
      'No. Keep personal, family and legal considerations in mind when choosing a name.',
      'Avasaram ledu. Peru enchukunetappudu mee ishtam, kutumbam, legal vishayaalu gurthunchukondi.',
    ),
    [0, 13],
  ),
  service(
    'vastu',
    p('Home Construction and Vastu', 'Inti Nirmaanam & Vastu'),
    p(
      'Discuss plot selection, room layouts and construction delays with reference to traditional Vastu principles.',
      'Illu kattadamlo aalasyam, plot empika, Vastu sandehaala gurinchi maatlaadandi.',
    ),
    p(
      'Vastu traditions use directions and a planning grid to think about entrances, open space and room functions. Local climate and daily use also matter.',
      'Vastu lo dikkulu, inti plan aadhaaramga gadulu, dwaaraalu ela unnaayo parisheelisthaaru.',
    ),
    p(
      'Orientation|Room use|Entrance and circulation',
      'Dikkulu|Gadula vaadakam|Pradhaana dwaaram, nadiche daari',
    ),
    p(
      'Bring a simple floor sketch with north marked. Omit address details.',
      'North gurthu pettina simple floor plan theesukurandi. Address akkarledu.',
    ),
    p('Should I make structural changes?', 'Illu maarchaalaa?'),
    p(
      'Consult a licensed architect or engineer before any change involving safety or structure.',
      'Nirmaanam leda bhadrathaku sambandhinchina maarpula mundu licensed architect leda engineer ni sampradinchandi.',
    ),
    [10, 6],
  ),
  service(
    'muhurtham',
    p('Muhurtham Selection', 'Shubha Muhurtham'),
    p(
      'Consider traditional timings for weddings, housewarmings and new beginnings.',
      'Pelli, gruha pravesham, kottha praarambhaalaku sampradaaya samayaalu choodandi.',
    ),
    p(
      'A Muhurtham is a time chosen for a particular rite. Local sunrise, Tithi, Nakshatra and family custom all shape the choice.',
      'Muhurtham ante oka kaaryaaniki enchukunna samayam. Sthaanika sooryodayam, thithi, nakshathram, mee sampradaayam mukhyam.',
    ),
    p('Ceremony type|Event location|Possible dates', 'Kaaryakramam|Jarige ooru|Anuvaina dates'),
    p(
      'Share the event location, possible dates and any restrictions at the venue.',
      'Ooru, dates, venue timings theesukurandi.',
    ),
    p('Does the event city matter?', 'Kaaryakramam jarige ooru mukhyamaa?'),
    p(
      'Yes. Sunrise varies by place, so share the actual event location before comparing times.',
      'Avunu. Ooruni batti sooryodayam maaruthundi. Kaabatti kaaryakramam ekkado munde cheppandi.',
    ),
    [2, 9],
  ),
  service(
    'graha-dosha',
    p('Graha Dosha Analysis', 'Graha Dosha Vishleshana'),
    p(
      'Ask what a particular planetary combination means in the context of your full birth chart.',
      'Meeru vinna graha dosham gurinchi mee mottham jathakamlo daani artham telusukondi.',
    ),
    p(
      'Different lineages interpret the same placement differently. A reading can examine how a rule is applied and when exceptions are considered.',
      'Oke graha sthaanaanni sampradaayaanni batti verugaa vivaristhaaru. Itara grahaala sthaanaalu, minahaayimpulu kooda choodaali.',
    ),
    p(
      'Chart combinations|Exceptions|Different interpretations',
      'Graha yogaalu|Minahaayimpulu|Vividha vivaranalu',
    ),
    p(
      'Bring the chart or term you have questions about.',
      'Mee chart leda sandeham unna dosham peru theesukurandi.',
    ),
    p('Does a Dosha mean harm is certain?', 'Dosham unte thappakunda haani jaruguthundaa?'),
    p(
      'No single placement determines your future. Take time to ask questions without fear or pressure.',
      'Ledu. Oka graha sthaanam mee bhavishyathunu nirnayinchadu. Thondarapadakunda mee sandehaalu adagandi.',
    ),
    [1, 12],
  ),
  service(
    'spiritual-remedies',
    p('Spiritual Remedies', 'Aadhyaathmika Parihaaraalu'),
    p(
      'Explore devotional practices that fit your beliefs and daily routine.',
      'Mee nammakam, rojuvaari jeevithaaniki saripoye bhakthi paddhathulu telusukondi.',
    ),
    p(
      'Prayer, charity and quiet reflection have different meanings across households. You can discuss their significance and decide what feels appropriate.',
      'Praarthana, daanam, dhyaanam okko kutumbamlo okko vidhanga chesthaaru. Meeku edi anuvainado maatlaadukovachu.',
    ),
    p('Prayer|Charitable acts|Family tradition', 'Praarthana|Daanam|Kutumba sampradaayam'),
    p('Mention any customs you already follow.', 'Meeru ippatike paatinche aachaaraalu cheppandi.'),
    p('Are remedies compulsory?', 'Parihaaraalu thappanisaraa?'),
    p(
      'They are optional spiritual practices. They cannot replace medical treatment or guarantee a result.',
      'Kaadu. Avi mee ishtam. Vaidyam leda nipunula salahaa badulugaa vaadakandi.',
    ),
    [11, 0],
  ),
  service(
    'personal-horoscope',
    p('Personalised Horoscope Reading', 'Mee Vyaktigatha Jathakam'),
    p(
      'Look beyond a general sign description with a reading focused on your own questions.',
      'Mee puttina vivaraala aadhaaramga mee prashnalaku sambandhinchina jathaka vishayaalu telusukondi.',
    ),
    p(
      'A personal reading can compare transits with the birth chart and the traditional sequence of planetary periods called Dashas.',
      'Mee janma kundali, graha gochaaram, prastutha dashanu polchi mee paristhithi gurinchi maatlaadukovachu.',
    ),
    p(
      'Personal themes|Transits|Plans for the year',
      'Mee prashnalu|Graha gochaaram|Ee yedaadi plans',
    ),
    p(
      'Pick a period or a change you would like to discuss.',
      'Meeru charchinchaalanukune samayam leda maarpu enchukondi.',
    ),
    p('Is this the same as a daily horoscope?', 'Idi daily rashi phalaala laantidenaa?'),
    p(
      'A general column addresses everyone under one sign. A personal reading considers your birth details and situation.',
      'Oka rashi phalitham aa rashi vaarandariki varthisthundi. Vyaktigatha reading mee puttina vivaraalu, mee prashnala meeda aadhaarapaduthundi.',
    ),
    [1, 4],
  ),
]
export type Service = (typeof services)[number]
