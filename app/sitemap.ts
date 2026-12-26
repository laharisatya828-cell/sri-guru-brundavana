import { paths, url } from '@/lib/seo'
import type { MetadataRoute } from 'next'
export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: url('te', path) }))
}
