# Calculation notes

These are approximate astronomical positions and traditional classifications for educational use. Accuracy in position does not validate predictive beliefs.

## Sources and conventions

- [Astronomy Engine](https://github.com/cosinekitty/astronomy) 2.1.19, MIT, runs in the browser. No birth details are sent to a provider or saved by the application. The separate enquiry form opens an external WhatsApp URL with the information entered there.
- Birth inputs cover Indian Standard Time from 1950 through today, UTC+05:30. Preset coordinates approximate city centres. Other locations in India can use decimal degrees north and east. The limits do not establish national boundaries. Historical time changes outside this period and foreign time zones are unsupported.
- Apparent geocentric ecliptic longitudes of date come from GeoVector and Ecliptic. Western zodiac uses the tropical Sun. Vedic signs use sidereal positions. The approximate Lahiri offset in degrees is 23.857092 + 1.396887 T + 0.000307 T² plus nutation in longitude, for TT Julian centuries T from J2000. This is a local approximation to the Lahiri convention, checked against Swiss Ephemeris. It is not a complete implementation of every ayanamsa variation.
- Janma Rashi uses the Moon in 12 equal sectors from sidereal Aries. Nakshatras divide the same circle into 27 equal sectors from Ashwini. Each has four equal Padas. The D1 chart uses fixed South Indian sign positions. Ascendant is the eastern horizon intersection computed from local apparent sidereal time, true obliquity and latitude. Rahu is the mean ascending lunar node and Ketu is opposite. Near a boundary, one minute of birth-time uncertainty can change a classification.
- Marriage matching implements only the basic Nadi Koota rule. In star order, repeat Adi, Madhya, Antya, Antya, Madhya, Adi through Revati. Different groups score 8 and equal groups score 0. No cancellation rules or other kootas are inferred. This is not a full 36-point result. Numerology repeatedly sums all Gregorian date digits until one remains, including 11 and 22.

## Hyderabad Panchangam

The date picker supports 1950–2099. Coordinates are 17.385° N, 78.4867° E with a level, sea-level horizon. SearchRiseSet uses the apparent upper limb with standard atmospheric refraction. Values are evaluated at sunrise in Asia/Kolkata. Display times round to the nearest minute. Buildings, local terrain, atmosphere, alternative sunrise definitions, ayanamsa and observance rules can change results.

- Tithi is the wrapped Moon minus Sun longitude divided into 12° intervals. Karana uses 6° intervals, starting with Kimstughna, followed by eight cycles of seven movable Karanas, then Shakuni, Chatushpada and Naga.
- Yoga uses the wrapped sum of sidereal Sun and Moon longitudes divided into 27 equal parts. Nakshatra uses the Moon alone.
- Split daylight into eight equal segments, numbered from 1. From Sunday through Saturday the Rahu sequence is 8,2,7,5,6,4,3. Yamagandam uses 5,4,3,2,1,7,6 and daytime Gulika uses 7,6,5,4,3,2,1.
- Festivals and auspicious windows cannot be inferred from a single sunrise sample. Configure the reviewed record in content/calendar.ts with ISO date keys, paired festival and/or muhurtham text, and a paired source citation. Use only licensed, locally verified Hyderabad entries. Include the event and IST interval in each window. Rebuild after editing. No entries are enabled by default.

## Reference checks

The test fixtures were obtained independently with pyswisseph 2.10.3.2, Moshier ephemeris, SIDM_LAHIRI, calc_ut with FLG_SIDEREAL and FLG_MOSEPH, MEAN_NODE and houses_ex for the same coordinates. The reference library is not a runtime dependency and is not distributed. Tests compare three UTC instants across 1985, 2000 and 2024 within 0.02 degrees. Three independent rise_trans checks for Hyderabad use 20 March 2024, 14 January 2025 and 20 October 2025, standard rise/set flags and a tolerance of one minute. Sunrise Tithi, Nakshatra, Yoga and Karana indices were derived from those reference longitudes. These are spot checks, not an accuracy guarantee for all dates or ritual use.
