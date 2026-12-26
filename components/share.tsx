'use client'
import { useState } from 'react'
import { Share2 } from 'lucide-react'
import { type Lang, whatsapp } from '@/lib/business'
export function Share({ l, url }: { l: Lang; url: string }) {
  const [hint, set] = useState('')
  return (
    <div className="pills">
      <a href={whatsapp + '?text=' + encodeURIComponent(url)}>
        {l === 'en' ? 'Share on WhatsApp' : 'వాట్సాప్‌లో పంచుకోండి'}
      </a>
      <button
        className="flex gap-2 items-center"
        onClick={async () => {
          try {
            if (navigator.share) await navigator.share({ url })
            else {
              await navigator.clipboard.writeText(url)
              set(l === 'en' ? 'Link copied' : 'లింకు కాపీ అయింది')
            }
          } catch {
            set(url)
          }
        }}
      >
        <Share2 size={16} />
        {l === 'en' ? 'Share' : 'పంచుకోండి'}
      </button>
      <span role="status" className="break-all">
        {hint}
      </span>
    </div>
  )
}
