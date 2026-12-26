import { pair as p, type Pair } from '@/lib/business'
function names(en: string, te: string) {
  return en.split('|').map((a, i) => p(a, te.split('|')[i]))
}
export const stars = names(
  'Ashwini|Bharani|Krittika|Rohini|Mrigashira|Ardra|Punarvasu|Pushya|Ashlesha|Magha|Purva Phalguni|Uttara Phalguni|Hasta|Chitra|Swati|Vishakha|Anuradha|Jyeshtha|Mula|Purva Ashadha|Uttara Ashadha|Shravana|Dhanishta|Shatabhisha|Purva Bhadrapada|Uttara Bhadrapada|Revati',
  'Ashwini|Bharani|Kruthika|Rohini|Mrugashira|Aarudra|Punarvasu|Pushyami|Aashlesha|Makha|Pubba|Uttara|Hastha|Chittha|Swati|Vishaakha|Anuraadha|Jyeshta|Moola|Poorvaashaadha|Uttaraashaadha|Shravanam|Dhanishta|Shathabhisham|Poorvaabhaadra|Uttaraabhaadra|Revathi',
)
export const yogas = names(
  'Vishkambha|Priti|Ayushman|Saubhagya|Shobhana|Atiganda|Sukarma|Dhriti|Shula|Ganda|Vriddhi|Dhruva|Vyaghata|Harshana|Vajra|Siddhi|Vyatipata|Variyana|Parigha|Shiva|Siddha|Sadhya|Shubha|Shukla|Brahma|Indra|Vaidhriti',
  'Vishkambham|Preethi|Aayushmaan|Soubhaagyam|Shobhana|Athigandam|Sukarma|Dhruthi|Shoolam|Gandam|Vruddhi|Dhruvam|Vyaaghaatham|Harshanam|Vajram|Siddhi|Vyatheepaatham|Vareeyaan|Parigham|Shivam|Siddham|Saadhyam|Shubham|Shuklam|Brahma|Indram|Vaidhruthi',
)
export const tithis = names(
  'Pratipada|Dwitiya|Tritiya|Chaturthi|Panchami|Shashthi|Saptami|Ashtami|Navami|Dashami|Ekadashi|Dwadashi|Trayodashi|Chaturdashi|Purnima|Amavasya',
  'Paadyami|Vidiya|Thadiya|Chavithi|Panchami|Shashti|Sapthami|Ashtami|Navami|Dashami|Ekaadashi|Dwaadashi|Thrayodashi|Chathurdashi|Pournami|Amaavaasya',
)
export const karanas = names(
  'Bava|Balava|Kaulava|Taitila|Gara|Vanija|Vishti|Shakuni|Chatushpada|Naga|Kimstughna',
  'Bava|Baalava|Koulava|Thaithila|Garaja|Vanija|Vishti|Shakuni|Chathushpaada|Naagava|Kimstughna',
)
export const labels = names(
  'Tithi|Nakshatra|Yoga|Karana|Sunrise|Sunset|Rahu Kalam|Yamagandam|Gulika Kalam|Hindu festivals|Auspicious dates',
  'Thithi|Nakshathram|Yogam|Karanam|Sooryodayam|Sooryaasthamayam|Raahu Kaalam|Yamagandam|Gulika Kaalam|Pandugalu|Shubha Muhurthaalu',
)
export const reviewed: Record<string, { festival?: Pair; muhurtham?: Pair; source: Pair }> = {}
