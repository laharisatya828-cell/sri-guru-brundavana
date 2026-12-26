import { Fragment } from 'react'
import { business, siteLanguage } from '@/lib/business'

const name = business.astrologer[siteLanguage]

// Keep metadata and alt text plain while emphasising the same name in visible copy.
export function HighlightName({ children = name }: { children?: string }) {
  if (!children.includes(name)) return children
  return children.split(name).map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <strong className="astrologerName">{name}</strong>}
      {part}
    </Fragment>
  ))
}
