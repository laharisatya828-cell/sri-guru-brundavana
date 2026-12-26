'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
export default function Missing() {
  const te = usePathname()?.startsWith('/te/')
  return (
    <div className="wrap blockpad text-center">
      <h1>404</h1>
      <p>{te ? 'ఈ పేజీ దొరకలేదు.' : 'This page could not be found.'}</p>
      <Link href={te ? '/te' : '/en'} className="btn">
        {te ? 'ముఖపుట' : 'Back to Home'}
      </Link>
    </div>
  )
}
