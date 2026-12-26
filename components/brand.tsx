import Link from 'next/link'
import { business, type Lang } from '@/lib/business'
export function PitamMark() {
  return (
    <svg viewBox="-52 -52 104 104" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => (
        <g key={i} transform={'rotate(' + i * 22.5 + ')'}>
          <path
            fill="#B88A3B"
            d="M0-51Q1-45 6-40Q10-33 0-26Q-10-33-6-40Q-1-45 0-51M0-44Q-8-34 0-30Q8-34 0-44"
            fillRule="evenodd"
          />
          <circle cx="8.35" cy="-42" r="1.6" fill="#681d32" />
        </g>
      ))}
      <circle r="29" stroke="#b88a3b" strokeWidth="2" fill="#fff9ed" />
      <circle r="25.8" fill="#681d32" />
      <path
        d="M-13 -7 C-8 -16 6 -10 -1 -3 Q-3 0 -8 0 C4 -4 4 13 -6 13 Q-14 13 -17 3 M0 0 C8 2 7 -9 15 -5 C22 1 13 16 6 7 M0 -15 Q4 -9 12 -14"
        stroke="#ffe1a4"
        strokeWidth="3.3"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="7" cy="-18" r="2.1" fill="#ffe1a4" />
    </svg>
  )
}
export function Brand({ l }: { l: Lang }) {
  return (
    <Link href={'/' + l} className="brand">
      <PitamMark />
      <span>
        {business.shortName[l]}
        <small>{business.subtitle[l]}</small>
      </span>
    </Link>
  )
}
export function WA() {
  return (
    <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">
      <path d="M20.5 3.5A11.9 11.9 0 0 0 1.8 17.86L.1 24l6.3-1.65a11.89 11.89 0 0 0 14.1-18.85ZM12 21.8a9.8 9.8 0 0 1-5-1.36l-.36-.21-3.73.98 1-3.62-.24-.38A9.86 9.86 0 1 1 12 21.8Zm5.5-7.4c-.3-.15-1.77-.88-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-2.52-1.26-3.7-2.4-4.53-3.85-.2-.35.2-.54.59-1.25.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.57-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.08 4.5 1.89.8 2.63.87 3.59.73.58-.09 1.76-.72 2.01-1.42.25-.69.25-1.29.18-1.41-.08-.13-.28-.2-.58-.35Z" />
    </svg>
  )
}
export function Halo() {
  return <span className="halo" aria-hidden="true" />
}
export function Divider() {
  return (
    <span aria-hidden="true" className="divider">
      <svg
        width="44"
        height="28"
        viewBox="0 0 44 28"
        stroke="currentColor"
        fill="none"
        strokeWidth="1.4"
      >
        <path d="M22 23Q11 16 22 3Q33 16 22 23ZM22 23Q9 25 3 12Q15 12 22 23Q29 12 41 12Q35 25 22 23M11 14L10 7L17 12M33 14L34 7L27 12" />
        <circle cx="22" cy="14" r="1.5" fill="currentColor" />
      </svg>
    </span>
  )
}
export function VedicInvocation({ l }: { l: Lang }) {
  return (
    <div className="vedicMantra">
      <span aria-hidden="true">ॐ</span>
      <span>{l === 'en' ? 'Om Sri Gurubhyo Namah' : 'Sri Gurubhyo Namah'}</span>
    </div>
  )
}

export function ConsultationFee({ l }: { l: Lang }) {
  return (
    <div className="consultationFee">
      {l === 'en' ? 'Consultation fee' : 'Consultation Fee'}
      <strong>
        {l === 'en' ? 'Just ' : ''}
        {business.consultationFee}
        {l === 'te' ? ' maatrame' : ''}
      </strong>
    </div>
  )
}
