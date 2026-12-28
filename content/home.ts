import { pair as p, type Pair } from '@/lib/business'
export type Detail = { title: Pair; image: string; alt: Pair; intro: Pair }
export const spiritual: Detail[] = [
  {
    title: p('Navaratnalu', 'నవరత్నాలు'),
    image: '/spiritual/navaratna.webp',
    alt: p('Nine gemstones with their names', 'పేర్లతో తొమ్మిది రత్నాలు'),
    intro: p(
      'Explore the traditional associations between the nine gemstones and the Navagrahas.',
      'నవరత్నాలకు, నవగ్రహాలకు మధ్య సంబంధాన్ని జ్యోతిష్య సంప్రదాయంలో ఎలా వివరిస్తారో అడగండి.',
    ),
  },
  {
    title: p('Rudraksha', 'రుద్రాక్షలు'),
    image: '/spiritual/rudraksha.webp',
    alt: p('An illustrated guide to Rudraksha beads', 'వివిధ ముఖాల రుద్రాక్షల వివరాలు'),
    intro: p(
      'Ask about different Rudraksha beads and their significance in family traditions.',
      'రుద్రాక్షల రకాలు, మీ కుటుంబ ఆచారాల్లో వాటి ప్రాముఖ్యం తెలుసుకోండి.',
    ),
  },
  {
    title: p('Navagrahas', 'నవగ్రహాలు'),
    image: '/spiritual/navagraha.webp',
    alt: p('The nine planetary deities', 'పేర్లతో నవగ్రహ విగ్రహాలు'),
    intro: p(
      'Discuss the Navagrahas, from Surya to Ketu, and their positions in your horoscope.',
      'సూర్యుడి నుంచి కేతువు వరకు నవగ్రహాల గురించి, మీ జాతకంలో వాటి స్థానాల గురించి చర్చించండి.',
    ),
  },
  {
    title: p('Naga Puja', 'నాగ పూజలు'),
    image: '/spiritual/naga.webp',
    alt: p('A Naga idol decorated with flowers', 'పూలతో అలంకరించిన నాగ ప్రతిమ'),
    intro: p(
      'Naga worship varies by region. Learn about the customs followed by your family.',
      'నాగ ఆరాధన ప్రాంతాన్ని బట్టి మారుతుంది. మీ కుటుంబ పద్ధతి గురించి అడగండి.',
    ),
  },
  {
    title: p('Kuja Graha Puja', 'కుజ గ్రహ పూజలు'),
    image: '/spiritual/kuja.webp',
    alt: p('Kuja with a ram', 'మేష వాహనంతో కుజ గ్రహ ప్రతిమ'),
    intro: p(
      'Ask about Kuja, marriage compatibility and customary prayers.',
      'కుజ గ్రహం, వివాహ పొంతన, సంప్రదాయ పూజా విధానాల గురించి మీ సందేహాలు అడగండి.',
    ),
  },
  {
    title: p('Marriage Rituals', 'వివాహ ఆచారాలు'),
    image: '/spiritual/arati.webp',
    alt: p('Two banana plants decorated with garlands', 'పూలమాలలతో అలంకరించిన రెండు అరటి మొక్కలు'),
    intro: p(
      'Learn about marriage customs involving banana plants and their meaning.',
      'అరటి మొక్కలతో చేసే వివాహ సంబంధ ఆచారాలు, వాటి అర్థం తెలుసుకోండి.',
    ),
  },
  {
    title: p('Rudraksha Faces', 'రుద్రాక్ష ముఖాలు'),
    image: '/spiritual/beads.webp',
    alt: p('Rudraksha beads with different markings', 'వివిధ ముఖాల రుద్రాక్ష గింజలు'),
    intro: p(
      'See how the natural grooves of a Rudraksha bead distinguish its faces.',
      'రుద్రాక్షపై ఉండే సహజ రేఖల ఆధారంగా ముఖాలను ఎలా గుర్తిస్తారో తెలుసుకోండి.',
    ),
  },
]
