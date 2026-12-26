# Calculation notes

These are approximate astronomical positions and traditional classifications for educational use. Accuracy in position does not validate predictive beliefs.

## Sources and conventions

- [Astronomy Engine](https://github.com/cosinekitty/astronomy) 2.1.19, MIT, runs on the server.
- Apparent geocentric ecliptic longitudes of date come from GeoVector and Ecliptic. Western zodiac uses the tropical Sun. Vedic signs use sidereal positions. The approximate Lahiri offset in degrees is 23.857092 + 1.396887 T + 0.000307 T² plus nutation in longitude, for TT Julian centuries T from J2000. This is a local approximation to the Lahiri convention, checked against Swiss Ephemeris. It is not a complete implementation of every ayanamsa variation.

## Hyderabad Panchangam

The calendar endpoint supplies today and the next six dates. It ignores query strings and refreshes at local midnight. Coordinates are 17.385° N, 78.4867° E with a level, sea-level horizon. SearchRiseSet uses the apparent upper limb with standard atmospheric refraction. Values are evaluated at sunrise in Asia/Kolkata. Display times round to the nearest minute. Buildings, local terrain, atmosphere, alternative sunrise definitions, ayanamsa and observance rules can change results.

- Tithi is the wrapped Moon minus Sun longitude divided into 12° intervals. Karana uses 6° intervals, starting with Kimstughna, followed by eight cycles of seven movable Karanas, then Shakuni, Chatushpada and Naga.
- Yoga uses the wrapped sum of sidereal Sun and Moon longitudes divided into 27 equal parts. Nakshatra uses the Moon alone.
- Split daylight into eight equal segments, numbered from 1. From Sunday through Saturday the Rahu sequence is 8,2,7,5,6,4,3. Yamagandam uses 5,4,3,2,1,7,6 and daytime Gulika uses 7,6,5,4,3,2,1.
- Festivals and auspicious windows cannot be inferred from a single sunrise sample. Configure the reviewed record in content/calendar.ts with ISO date keys, paired festival and/or muhurtham text, and a paired source citation. Use only licensed, locally verified Hyderabad entries. Include the event and local interval in each window. Rebuild after editing. No entries are enabled by default.

## Reference checks

The test fixtures were obtained independently with pyswisseph 2.10.3.2, Moshier ephemeris, SIDM_LAHIRI, calc_ut with FLG_SIDEREAL and FLG_MOSEPH, MEAN_NODE and houses_ex for the same coordinates. The reference library is not a runtime dependency and is not distributed. Tests compare three UTC instants across 1985, 2000 and 2024 within 0.02 degrees. Three independent rise_trans checks for Hyderabad use 20 March 2024, 14 January 2025 and 20 October 2025, standard rise/set flags and a tolerance of one minute. Sunrise Tithi, Nakshatra, Yoga and Karana indices were derived from those reference longitudes. These are spot checks, not an accuracy guarantee for all dates or ritual use.
