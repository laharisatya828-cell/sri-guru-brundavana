import { paths, alternates, url } from '@/lib/seo'
import type { MetadataRoute } from 'next'
export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    (['en', 'te'] as const).map((l) => ({
      url: url(l, path),
      alternates: { languages: alternates(path) },
    })),
  )
}
