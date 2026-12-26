import { pair as p, type Pair } from '@/lib/business'
function names(en: string, te: string) {
  return en.split('|').map((a, i) => p(a, te.split('|')[i]))
}
export const stars = names(
  'Ashwini|Bharani|Krittika|Rohini|Mrigashira|Ardra|Punarvasu|Pushya|Ashlesha|Magha|Purva Phalguni|Uttara Phalguni|Hasta|Chitra|Swati|Vishakha|Anuradha|Jyeshtha|Mula|Purva Ashadha|Uttara Ashadha|Shravana|Dhanishta|Shatabhisha|Purva Bhadrapada|Uttara Bhadrapada|Revati',
  'అశ్విని|భరణి|కృత్తిక|రోహిణి|మృగశిర|ఆరుద్ర|పునర్వసు|పుష్యమి|ఆశ్లేష|మఖ|పుబ్బ|ఉత్తర|హస్త|చిత్త|స్వాతి|విశాఖ|అనూరాధ|జ్యేష్ఠ|మూల|పూర్వాషాఢ|ఉత్తరాషాఢ|శ్రవణం|ధనిష్ఠ|శతభిషం|పూర్వాభాద్ర|ఉత్తరాభాద్ర|రేవతి',
)
export const yogas = names(
  'Vishkambha|Priti|Ayushman|Saubhagya|Shobhana|Atiganda|Sukarma|Dhriti|Shula|Ganda|Vriddhi|Dhruva|Vyaghata|Harshana|Vajra|Siddhi|Vyatipata|Variyana|Parigha|Shiva|Siddha|Sadhya|Shubha|Shukla|Brahma|Indra|Vaidhriti',
  'విష్కంభం|ప్రీతి|ఆయుష్మాన్|సౌభాగ్యం|శోభన|అతిగండం|సుకర్మ|ధృతి|శూలం|గండం|వృద్ధి|ధ్రువం|వ్యాఘాతం|హర్షణం|వజ్రం|సిద్ధి|వ్యతీపాతం|వరీయాన్|పరిఘం|శివం|సిద్ధం|సాధ్యం|శుభం|శుక్లం|బ్రహ్మ|ఇంద్రం|వైధృతి',
)
export const tithis = names(
  'Pratipada|Dwitiya|Tritiya|Chaturthi|Panchami|Shashthi|Saptami|Ashtami|Navami|Dashami|Ekadashi|Dwadashi|Trayodashi|Chaturdashi|Purnima|Amavasya',
  'పాడ్యమి|విదియ|తదియ|చవితి|పంచమి|షష్ఠి|సప్తమి|అష్టమి|నవమి|దశమి|ఏకాదశి|ద్వాదశి|త్రయోదశి|చతుర్దశి|పౌర్ణమి|అమావాస్య',
)
export const karanas = names(
  'Bava|Balava|Kaulava|Taitila|Gara|Vanija|Vishti|Shakuni|Chatushpada|Naga|Kimstughna',
  'బవ|బాలవ|కౌలవ|తైతిల|గరజ|వణిజ|విష్టి|శకుని|చతుష్పాద|నాగవ|కింస్తుఘ్న',
)
export const labels = names(
  'Tithi|Nakshatra|Yoga|Karana|Sunrise|Sunset|Rahu Kalam|Yamagandam|Gulika Kalam|Hindu festivals|Auspicious dates',
  'తిథి|నక్షత్రం|యోగం|కరణం|సూర్యోదయం|సూర్యాస్తమయం|రాహుకాలం|యమగండం|గుళిక కాలం|హిందూ పండుగలు|శుభ ముహూర్తాలు',
)
export const planets = names(
  'Sun|Moon|Mars|Mercury|Jupiter|Venus|Saturn|Rahu|Ketu|Ascendant',
  'సూర్యుడు|చంద్రుడు|కుజుడు|బుధుడు|గురుడు|శుక్రుడు|శని|రాహువు|కేతువు|లగ్నం',
)
export const reviewed: Record<string, { festival?: Pair; muhurtham?: Pair; source: Pair }> = {}
export const tools = names(
  'Kundali|Rashi finder|Nakshatra finder|Nadi matching|Numerology|Western zodiac|Muhurtham',
  'జన్మ కుండలి|చంద్ర రాశి|జన్మ నక్షత్రం|నాడీ పొంతన|అంక శాస్త్రం|పాశ్చాత్య సూర్య రాశి|ముహూర్తం',
)
export const toolIds = [
  'kundali',
  'rashi',
  'nakshatra',
  'matching',
  'numerology',
  'zodiac',
  'muhurtham',
]
