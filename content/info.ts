import { pair as p } from '@/lib/business'
import { ui } from './ui'
export const legal = {
  privacy: [
    [
      p('Enquiries and WhatsApp', 'సందేశాలు, వాట్సాప్'),
      p(
        'Your enquiry is prepared in this browser. Continuing opens an external WhatsApp URL containing the details you enter, which may remain in browser history. WhatsApp processes the link under its own privacy terms. Send the message there to share it with Sri Guru Brundavana Jyothishyapitam for appointment coordination. Avoid sensitive information.',
        'మీ వివరాలతో ఈ బ్రౌజర్‌లోనే సందేశం తయారవుతుంది. కొనసాగితే ఆ వివరాలు ఉన్న వాట్సాప్ లింకు తెరుచుకుంటుంది. అది బ్రౌజర్ చరిత్రలో ఉండవచ్చు. వాట్సాప్ గోప్యతా నిబంధనలు వర్తిస్తాయి. అక్కడ సందేశం పంపితే సమయం నిర్ణయించడానికి వివరాలు శ్రీ గురు బృందావన జ్యోతిష్యపీఠానికి చేరతాయి. సున్నితమైన సమాచారం ఇవ్వకండి.',
      ),
    ],
    [
      p('Birth data and preferences', 'జన్మ వివరాలు, భాష'),
      p(
        'Astrology tools calculate on this device. The site has no enquiry database and does not save birth details. A language cookie remembers your selection for up to a year. Clear site data to reset it. Hosting providers may keep standard request logs, including IP addresses, for security.',
        'జ్యోతిష్య గణనలు ఈ పరికరంలోనే జరుగుతాయి. ఈ సైట్ జన్మ వివరాలను, సంప్రదింపు సందేశాలను భద్రపరచదు. భాష ఎంపికను గరిష్ఠంగా ఏడాది పాటు కుకీలో ఉంచుతుంది. మార్చడానికి సైట్ డేటా తొలగించవచ్చు. భద్రత కోసం హోస్టింగ్ సంస్థలు ఐపీ చిరునామా వంటి వివరాలు నమోదు చేయవచ్చు.',
      ),
    ],
    [
      p('Embedded map', 'స్థాన పటం'),
      p(
        'When the footer map loads, your browser connects to Google Maps. Google receives your IP address and browser information and may use cookies under its privacy policy.',
        'పేజీ దిగువన మ్యాప్ లోడ్ అయినప్పుడు మీ బ్రౌజర్ గూగుల్ మ్యాప్స్‌కు కనెక్ట్ అవుతుంది. మీ ఐపీ చిరునామా, బ్రౌజర్ వివరాలు గూగుల్‌కు అందుతాయి. గూగుల్ తన గోప్యతా విధానం ప్రకారం కుకీలను ఉపయోగించవచ్చు.',
      ),
    ],
    [
      p('Your choices', 'మీ ఎంపికలు'),
      p(
        'Maps, phone and sharing links open separate services. Contact us by phone or WhatsApp with questions about a message you sent or to request correction or deletion.',
        'మ్యాప్స్, ఫోన్, పంచుకునే లింకులు వేర్వేరు సేవలను తెరుస్తాయి. పంపిన వివరాలపై ప్రశ్నలకు, సవరణ లేదా తొలగింపు కోరడానికి ఫోన్ లేదా వాట్సాప్ ద్వారా సంప్రదించండి.',
      ),
    ],
  ],
  terms: [
    [p('Appointments', 'సమయం ఖరారు'), ui.confirm],
    [
      p('Before visiting', 'రాక ముందు'),
      p(
        'Confirm charges, directions and any changes directly. Enquiries do not take payment or reserve a slot. Only share information you have permission to use.',
        'రుసుము, చిరునామా, మార్పుల గురించి నేరుగా నిర్ధారించుకోండి. సందేశం పంపడం వల్ల సమయం ఖరారు కాదు. సైట్‌లో చెల్లింపులు లేవు. అనుమతి ఉన్న వివరాలే ఇవ్వండి.',
      ),
    ],
    [
      p('Using the website', 'సైట్ వినియోగం'),
      p(
        'Use these educational materials and tools for personal reflection. Check important calculations independently. You are responsible for your choices. External services have their own terms.',
        'ఇక్కడి వ్యాసాలు, పరికరాలను వ్యక్తిగత అవగాహన కోసం వాడండి. ముఖ్య గణనలను విడిగా సరిచూసుకోండి. మీ నిర్ణయాలకు మీరే బాధ్యులు. బయటి సేవలకు వాటి నిబంధనలు వర్తిస్తాయి.',
      ),
    ],
  ],
  disclaimer: [
    [p('Scope of astrology', 'జ్యోతిష్యం పరిధి'), ui.notice],
    [
      p('Personal decisions', 'వ్యక్తిగత నిర్ణయాలు'),
      p(
        'No outcome in health, finances, work or relationships is guaranteed. Readings and spiritual practices cannot replace qualified medical, legal, financial or mental health care. Seek appropriate professional advice and make decisions freely.',
        'ఆరోగ్యం, ఆర్థికం, వృత్తి, బంధాల విషయాల్లో ఏ ఫలితానికీ హామీ లేదు. జాతక పఠనం, ఆధ్యాత్మిక పద్ధతులు వైద్య, న్యాయ, ఆర్థిక, మానసిక ఆరోగ్య నిపుణుల సేవలకు ప్రత్యామ్నాయాలు కావు. తగిన సలహా తీసుకొని స్వేచ్ఛగా నిర్ణయించుకోండి.',
      ),
    ],
    [
      p('Calendar conventions', 'పంచాంగ పద్ధతులు'),
      p(
        'Approximate calculations vary by place, time, ayanamsa and custom. Confirm ceremonial dates locally before making arrangements.',
        'ప్రదేశం, సమయం, అయనాంశం, ఆచారాల ప్రకారం గణనలు మారవచ్చు. ఏర్పాట్లకు ముందు స్థానికంగా తేదీలు నిర్ధారించుకోండి.',
      ),
    ],
  ],
}
