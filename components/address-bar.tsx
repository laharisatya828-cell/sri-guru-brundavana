import { MapPin } from 'lucide-react'
import { address, type Lang } from '@/lib/business'

export function AddressBar({ l }: { l: Lang }) {
  return (
    <address className="vedicAddressBox">
      <MapPin size={20} aria-hidden />
      <div>
        <strong>{l === 'te' ? 'Maa Address' : 'Address'}</strong>
        {address(l)}
      </div>
    </address>
  )
}
