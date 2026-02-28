import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://pokrivniteremonti.com'
  
  const services = [
    'remont-na-pokrivi',
    'hidroizolacia',
    'novi-pokrivi',
    'tenekedjiiski-uslugi',
    'nadstroika-na-tavani',
    'avariini-remonti'
  ]

  const blogPosts = [
    'kak-da-izberem-maistor-za-remont-na-pokrivi-v-sofia',
    'ceni-za-remont-na-pokrivi-2026-kakvo-da-ochakvame',
    'predimstva-na-metalnite-keremidi-izgrajdane-na-pokriv',
    'hidroizolacia-na-pokrivi-zashto-e-vajna-za-doma'
  ]

  const staticPages = [
    '',
    '/services',
    '/za-nas',
    '/ceni',
    '/galeria',
    '/kontakti',
    '/blog',
    '/gradove'
  ].map(route => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  const servicePages = services.map(slug => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const blogPages = blogPosts.map(slug => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticPages, ...servicePages, ...blogPages]
}