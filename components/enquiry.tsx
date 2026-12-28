'use client'
import { HighlightName } from '@/components/highlight-name'
import { useEffect, useSyncExternalStore } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { enquirySchema, fields, type Enquiry, whatsappURL } from '@/lib/enquiry'
import { business, type Lang, today } from '@/lib/business'
import { ui } from '@/content/ui'
import { WA } from './brand'
export function EnquiryForm({
  l,
  options,
  slugs,
}: {
  l: Lang
  options: string[]
  slugs: string[]
}) {
  const min = useSyncExternalStore(subscribe, today, () => '')
  const {
    register,
    setValue,
    formState: { errors, isSubmitting },
    handleSubmit,
    setError,
  } = useForm<Enquiry>({
    resolver: zodResolver(enquirySchema(l, options)),
    defaultValues: { language: business.languages[l === 'en' ? 1 : 0][l] },
  })
  useEffect(() => {
    const selectTopic = () => {
      const topic = options[slugs.indexOf(window.location.hash.slice(1))]
      if (topic) setValue('service', topic, { shouldValidate: true })
    }
    selectTopic()
    window.addEventListener('hashchange', selectTopic)
    return () => window.removeEventListener('hashchange', selectTopic)
  }, [options, slugs, setValue])
  const submit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 180))
      window.location.assign(whatsappURL(data, l))
    } catch {
      setError('root', {
        message:
          l === 'en'
            ? 'Unable to open WhatsApp. Please call instead.'
            : 'వాట్సాప్ తెరుచుకోలేదు. దయచేసి ఫోన్ చేయండి.',
      })
    }
  })
  return (
    <form className="paper" noValidate onSubmit={submit}>
      <h2>{l === 'en' ? 'Consultation Enquiry' : 'సంప్రదింపు వివరాలు'}</h2>
      <p>
        {l === 'en'
          ? 'Review and send your enquiry in WhatsApp. Sending a message does not reserve a time.'
          : 'వాట్సాప్‌లో వివరాలు సరిచూసుకొని సందేశం పంపండి.'}{' '}
        <HighlightName>{ui.confirm[l]}</HighlightName>
      </p>
      <p className="visitNote">
        {l === 'en'
          ? 'Consultations take place in person in Miyapur, Hyderabad. Choose your preferred date and time below.'
          : 'ప్రత్యక్ష సంప్రదింపులు హైదరాబాద్‌లోని మియాపూర్‌లో జరుగుతాయి. మీకు అనువైన తేదీ, సమయం ఎంచుకోండి.'}
      </p>
      <div className="fields">
        {(Object.keys(fields) as (keyof Enquiry)[]).map((k) => {
          const props = {
            ...register(k),
            required: k !== 'message',
            'aria-invalid': !!errors[k],
            'aria-describedby': errors[k] ? k + '-error' : undefined,
          }
          return (
            <label key={k} className={k === 'message' ? 'wide' : ''}>
              {fields[k][l]}
              {k === 'message' ? (l === 'en' ? ' (optional)' : ' (ఐచ్ఛికం)') : ''}
              {k === 'service' || k === 'language' ? (
                <select {...props}>
                  <option value="">{l === 'en' ? 'Select' : 'ఎంచుకోండి'}</option>
                  {(k === 'service' ? options : business.languages.map((a) => a[l])).map((a) => (
                    <option key={a}>{a}</option>
                  ))}
                </select>
              ) : k === 'message' ? (
                <textarea {...props} rows={3} maxLength={500} />
              ) : (
                <input
                  {...props}
                  type={k === 'phone' ? 'tel' : k === 'name' ? 'text' : k}
                  min={k === 'date' ? min : undefined}
                  autoComplete={k === 'name' ? 'name' : k === 'phone' ? 'tel' : undefined}
                />
              )}
              {errors[k] && (
                <span id={k + '-error'} className="error" role="alert">
                  {errors[k].message}
                </span>
              )}
            </label>
          )
        })}
      </div>
      {errors.root && <p role="alert">{errors.root.message}</p>}
      <button className="btn" disabled={isSubmitting}>
        <WA />
        {isSubmitting ? (l === 'en' ? 'Opening…' : 'తెరుచుకుంటోంది…') : ui.enquire[l]}
      </button>
    </form>
  )
}
function subscribe(callback: () => void) {
  const timer = setInterval(callback, 60000)
  return () => clearInterval(timer)
}
