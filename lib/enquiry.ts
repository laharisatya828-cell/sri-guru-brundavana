import { z } from 'zod'
import { business, type Lang, today, whatsapp, pair as p, localized } from './business'
export const fields = {
  name: p('Full name', 'పూర్తి పేరు'),
  phone: p('Mobile number', 'మొబైల్ నంబరు'),
  service: p('Preferred service', 'కావలసిన సేవ'),
  date: p('Preferred date', 'కోరుకునే తేదీ'),
  time: p('Preferred time (IST)', 'కోరుకునే సమయం (భారత కాలమానం)'),
  language: p('Preferred language', 'భాష'),
  message: p('Additional message', 'ఇతర వివరాలు'),
}
export const enquirySchema = (l: Lang, available: string[]) => {
  const choose = l === 'en' ? 'Choose an option.' : 'ఒకటి ఎంచుకోండి.'
  const clean = (s: string) => !/[<>]|\p{Cc}/u.test(s.replaceAll('\n', ''))
  return z
    .object({
      name: z
        .string()
        .trim()
        .regex(
          /^[\p{L}\p{M} .’'-]{2,80}$/u,
          l === 'en' ? 'Enter your full name in letters.' : 'మీ పూర్తి పేరు అక్షరాల్లో రాయండి.',
        )
        .refine((a) => /\p{L}/u.test(a), l === 'en' ? 'Enter a name.' : 'పేరు రాయండి.'),
      phone: z
        .string()
        .trim()
        .regex(
          /^(?:\+?91[ -]?)?[6-9]\d{4}[ -]?\d{5}$/,
          l === 'en' ? 'Enter a 10-digit Indian mobile number.' : 'భారతీయ మొబైల్ నంబరు 10 అంకెల్లో రాయండి.',
        ),
      service: z.string().refine((v) => available.includes(v), choose),
      date: z
        .string()
        .refine(
          (v) => z.iso.date().safeParse(v).success && v >= today(),
          l === 'en' ? 'Choose today or a later date.' : 'ఈరోజు లేదా తర్వాతి తేదీ ఎంచుకోండి.',
        ),
      time: z
        .string()
        .regex(/^([01]\d|2[0-3]):[0-5]\d$/, l === 'en' ? 'Choose a time.' : 'సమయం ఎంచుకోండి.'),
      language: z.string().refine((v) => business.languages.some((k) => k[l] === v), choose),
      message: z
        .string()
        .trim()
        .max(500, l === 'en' ? 'Use up to 500 characters.' : '500 అక్షరాల వరకు రాయండి.')
        .refine(
          clean,
          l === 'en'
            ? 'Remove angle brackets or control characters.'
            : 'ప్రత్యేక నియంత్రణ గుర్తులు, కోణ బ్రాకెట్లు తొలగించండి.',
        ),
    })
    .refine(
      (v) => !v.date || !v.time || Date.parse(v.date + 'T' + v.time + ':00+05:30') > Date.now(),
      { path: ['time'], message: l === 'en' ? 'Choose a future time.' : 'ఇప్పటి తర్వాతి సమయం ఎంచుకోండి.' },
    )
}
export type Enquiry = z.infer<ReturnType<typeof enquirySchema>>
export function whatsappURL(data: Enquiry, l: Lang) {
  const text = [
    (l === 'en' ? 'Namaste, ' : 'నమస్కారం, ') + business.name[l] + '.',
    '',
    l === 'en'
      ? 'I would like to enquire about an in-person astrology consultation.'
      : 'ప్రత్యక్ష జ్యోతిష్య సంప్రదింపులకు సమయం కోరుతున్నాను.',
    '',
    ...(Object.keys(fields) as (keyof Enquiry)[])
      .filter((k) => data[k])
      .map((k) => fields[k][l] + ': ' + (k === 'date' ? localized(data.date, l) : data[k])),
    '',
    l === 'en'
      ? `Please confirm availability and session length for the ${business.consultationFee} consultation.`
      : `${business.consultationFee} సంప్రదింపుకు అందుబాటులో ఉన్న సమయం, వ్యవధి తెలియజేయండి.`,
  ].join('\n')
  return whatsapp + '?text=' + encodeURIComponent(text)
}
