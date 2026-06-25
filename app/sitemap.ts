import type { MetadataRoute } from 'next'

const BASE = 'https://ajumaflow.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  return [
    { url: `${BASE}/`,         priority: 1.0, changeFrequency: 'weekly'  as const, lastModified: now },
    { url: `${BASE}/pricing`,  priority: 0.9, changeFrequency: 'weekly'  as const, lastModified: now },
    { url: `${BASE}/features`, priority: 0.8, changeFrequency: 'monthly' as const, lastModified: now },
    { url: `${BASE}/modules`,  priority: 0.8, changeFrequency: 'monthly' as const, lastModified: now },
    { url: `${BASE}/compare`,  priority: 0.7, changeFrequency: 'monthly' as const, lastModified: now },
  ]
}
