import { z } from 'zod'
import { business, type Lang, today, whatsapp, pair as p, localized } from './business'
export const fields = {
  name: p('Full name', 'Mee poorthi peru'),
  phone: p('Mobile number', 'Mobile number'),
  service: p('Preferred service', 'Kaavalsina seva'),
  date: p('Preferred date', 'Meeku anuvaina date'),
  time: p('Preferred time', 'Meeku anuvaina time'),
  language: p('Preferred language', 'Maatlaade bhaasha'),
  message: p('Additional message', 'Inka emaina cheppaala?'),
}
export const enquirySchema = (l: Lang, available: string[]) => {
  const choose = l === 'en' ? 'Choose an option.' : 'Okati enchukondi.'
  const clean = (s: string) => !/[<>]|\p{Cc}/u.test(s.replaceAll('\n', ''))
  return z
    .object({
      name: z
        .string()
        .trim()
        .regex(
          /^[\p{L}\p{M} .’'-]{2,80}$/u,
          l === 'en'
            ? 'Enter your full name in letters.'
            : 'Mee poorthi peru aksharaalatho raayandi.',
        )
        .refine((a) => /\p{L}/u.test(a), l === 'en' ? 'Enter a name.' : 'Mee peru raayandi.'),
      phone: z
        .string()
        .trim()
        .regex(
          /^(?:\+?91[ -]?)?[6-9]\d{4}[ -]?\d{5}$/,
          l === 'en'
            ? 'Enter a 10-digit Indian mobile number.'
            : '10 ankela Indian mobile number ivvandi.',
        ),
      service: z.string().refine((v) => available.includes(v), choose),
      date: z
        .string()
        .refine(
          (v) => z.iso.date().safeParse(v).success && v >= today(),
          l === 'en' ? 'Choose today or a later date.' : 'Ee roju leda tharvaatha date enchukondi.',
        ),
      time: z
        .string()
        .regex(/^([01]\d|2[0-3]):[0-5]\d$/, l === 'en' ? 'Choose a time.' : 'Time enchukondi.'),
      language: z.string().refine((v) => business.languages.some((k) => k[l] === v), choose),
      message: z
        .string()
        .trim()
        .max(500, l === 'en' ? 'Use up to 500 characters.' : '500 aksharaala lopu raayandi.')
        .refine(
          clean,
          l === 'en'
            ? 'Remove angle brackets or control characters.'
            : 'Angle brackets, control characters theeseyandi.',
        ),
    })
    .refine(
      (v) => !v.date || !v.time || Date.parse(v.date + 'T' + v.time + ':00+05:30') > Date.now(),
      {
        path: ['time'],
        message: l === 'en' ? 'Choose a future time.' : 'Ippati tharvaatha time enchukondi.',
      },
    )
}
export type Enquiry = z.infer<ReturnType<typeof enquirySchema>>
export function whatsappURL(data: Enquiry, l: Lang) {
  const text = [
    (l === 'en' ? 'Namaste, ' : 'Namaskaaram, ') + business.name[l] + '.',
    '',
    l === 'en'
      ? 'I would like to enquire about an in-person astrology consultation.'
      : 'Nenu neruga kalavadaaniki appointment kaavaali.',
    '',
    ...(Object.keys(fields) as (keyof Enquiry)[])
      .filter((k) => data[k])
      .map((k) => fields[k][l] + ': ' + (k === 'date' ? localized(data.date) : data[k])),
    '',
    l === 'en'
      ? `Please confirm availability and session length for the ${business.consultationFee} consultation.`
      : `${business.consultationFee} consultation ki ye time available ga undo, entha sepu untundo cheppandi.`,
  ].join('\n')
  return whatsapp + '?text=' + encodeURIComponent(text)
}
