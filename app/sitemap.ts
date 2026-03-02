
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
    'remont-na-pokrivi-sled-gradushka-kakvo-da-pravim',
    'kak-da-sprem-tech-ot-pokriva-vremenno-i-traino',
    'sravnenie-na-keremidi-bramac-tondach-ili-kebe',
    'kak-da-izberem-maistor-za-remont-na-pokrivi-v-sofia',
    'ceni-za-remont-na-pokrivi-2026-kakvo-da-ochakvame',
    'predimstva-na-metalnite-keremidi-izgrajdane-na-pokriv',
    'hidroizolacia-na-pokrivi-zashto-e-vajna-za-doma'
  ]

  const cities = [
    "sofia", "plovdiv", "varna", "burgas", "ruse", "stara-zagora", "pleven", "sliven", 
    "dobrich", "shumen", "pernik", "haskovo", "yambol", "pazardjik", "blagoevgrad", 
    "veliko-turnovo", "vraca", "gabrovo", "vidin", "montana", "kyustendil", 
    "kurdjali", "lovech", "silistra", "razgrad", "smolyan", "turgovishte", "dupnica",
    "kazanluk", "asenovgrad", "dimitrovgrad", "sandanski", "samokov", "lom", "svishtov",
    "troyan", "velingrad", "botevgrad", "goce-delchev", "peshtera", "karlovo", 
    "svilengrad", "panagyurishte", "chirpan", "popovo", "rakovski", "radomir", 
    "purvomay", "berkovica", "radnevo", "pomorie", "provadiya", "novi-pazar", 
    "cherven-bryag", "kozloduy", "sevlievo", "mezdra", "ihtiman", "omurtag", 
    "simitli", "septemvri", "sopot", "krichim", "beloslav", "devnya", "bojurishte", 
    "kostinbrod", "elin-pelin"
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

  const cityPages = cities.map(slug => ({
    url: `${baseUrl}/gradove/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }))

  return [...staticPages, ...servicePages, ...blogPages, ...cityPages]
}
