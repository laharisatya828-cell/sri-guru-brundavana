import { Fragment } from 'react'
import { business, type Lang } from '@/lib/business'

// Keep metadata and alt text plain while emphasising the same name in visible copy.
export function HighlightName({ children, l = 'en' }: { children?: string; l?: Lang }) {
  children ??= business.astrologer[l]
  const name = children.includes(business.astrologer.te)
    ? business.astrologer.te
    : business.astrologer.en
  if (!children.includes(name)) return children
  return children.split(name).map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <strong className="astrologerName">{name}</strong>}
      {part}
    </Fragment>
  ))
}
