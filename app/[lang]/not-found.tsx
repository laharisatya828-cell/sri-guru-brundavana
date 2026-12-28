'use client'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
export default function Missing() {
  const te = usePathname().split('/')[1] === 'te'
  return (
    <div className="wrap blockpad text-center">
      <h1>404</h1>
      <p>{te ? 'ఈ పేజీ కనిపించలేదు.' : 'We couldn’t find this page.'}</p>
      <Link className="btn" href={te ? '/te' : '/en'}>
        {te ? 'ముఖపుటకు వెళ్లండి' : 'Return Home'}
      </Link>
    </div>
  )
}
