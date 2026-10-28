import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://pokrivniteremonti.com'
  
  const services = [
    'remont-na-pokrivi',
    'chastichen-remont-na-pokrivi',
    'hidroizolacia',
    'novi-pokrivi',
    'tenekedjiiski-uslugi',
    'nadstroika-na-tavani',
    'avariini-remonti'
  ]

  const blogPosts = [
    'remont-na-pokrivi-v-pokraininite-na-sofia-expert-analysis',
    'kolko-vreme-otnema-remont-na-pokriv-sofia',
    'remont-na-pokrivi-v-centura-na-sofia-predizvikatelstva',
    'moje-li-da-se-smenia-pokriv-dokato-se-jivee-v-kyshtata',
    'remont-na-pokrivi-sofia-expert-guide-2026',
    'remont-na-pokrivi-plovdiv-expert-guide-2026',
    'chastichen-remont-na-pokrivi-plovdiv-technical-guide',
    'chesti-greshki-pri-remont-na-pokrivi-plovdiv-analysis',
    'remont-na-pokrivi-pernik-expert-guide-2026',
    'pernik-pokrivi-hidroizolacia-technical-analysis',
    'inovacii-v-remonta-na-pokrivi-dronove-i-izkustven-intelekt',
    'smart-materiali-za-pokrivi-nano-tehnologii-i-samovyzstanoviavane',
    'ekologichni-inovacii-v-remonta-na-pokrivi-zeleni-reshenia',
    'montaj-i-poddrujka-na-pokrivni-prozorci-velux-v-bulgaria',
    'solarni-paneli-vyrhu-pokriva-montaj-i-hidroizolacia',
    'remont-na-pokrivi-sled-gradushka-kakvo-da-pravim',
    'kak-da-sprem-tech-ot-pokriva-vremenno-i-traino',
    'sravnenie-na-keremidi-bramac-tondach-ili-kebe',
    'kak-da-izberem-maistor-za-remont-na-pokrivi-v-sofia',
    'ceni-za-remont-na-pokrivi-2026-kakvo-da-ochakvame',
    'predimstva-na-metalnite-keremidi-izgrajdane-na-pokriv',
    'hidroizolacia-na-pokrivi-zashto-e-vajna-za-doma',
    'poddrujka-na-pokriva-prez-zimata-ledeni-visulki',
    'kak-letnite-jegi-vliiat-na-pokriva',
    'zashtita-na-pokriva-ot-silni-vetrove-i-buri',
    'pochistvane-na-ulutzi-esen-vajnost',
    'proletna-inspektziia-na-pokriva-spisuk',
    'bitumni-shindli-vs-metalni-keremidi-sravnenie',
    'toploizolacia-na-pokriva-kak-da-spestim-ot-smetki',
    'hidroizolacia-plovdiv-expert-guide-2026',
    'hidroizolacia-shumen-expert-guide-2026'
  ]

  const cities = [
    "софия", "пловдив", "варна", "бургас", "русе", "стара-загора", "плевен", "сливен", 
    "добрич", "шумен", "перник", "хасково", "ямбол", "пазарджик", "благоевград", 
    "велико-търново", "враца", "габрово", "видин", "монтана", "кюстендил", 
    "кърджали", "ловеч", "силистра", "разград", "смолян", "търговище", "дупница",
    "казанлък", "асеновград", "димитровград", "сандански", "самоков", "лом", "свищов",
    "троян", "велинград", "ботевград", "гоце-делчев", "пещера", "карлово", 
    "свиленград", "панагюрище", "чирпан", "попово", "раковски", "радомир", 
    "първомай", "берковица", "раднево", "поморие", "провадия", "нови-пазар", 
    "червен-бряг", "козлодуй", "севлиево", "мездра", "ихтиман", "омуртаг", 
    "симитли", "септември", "сопот", "кричим", "белослав", "девня", "божурище", 
    "костинброд", "елин-пелин"
  ]

  const staticPages = [
    '',
    '/services',
    '/za-nas',
    '/ceni',
    '/galeria',
    '/kontakti',
    '/blog',
    '/gradove',
    '/speshen-remont-na-pokrivi'
  ].map(route => ({
    url: `${baseUrl}${route}${route === '' ? '/' : ''}`,
    lastModified: new Date('2025-06-01'),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  const servicePages = services.map(slug => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: new Date('2025-06-01'),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const partialRepairCityPages = cities.map(city => ({
    url: `${baseUrl}/services/chastichen-remont-na-pokrivi/частичен-ремонт-на-покриви-${city}`,
    lastModified: new Date('2025-06-01'),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  const blogPages = blogPosts.map(slug => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: new Date('2025-06-01'),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  const cityPages = cities.map(city => {
    // Technical fix for Vidin Hindi-char mapping issue
    const slug = city === "видин" ? "विदिन" : city;
    return {
      url: `${baseUrl}/gradove/ремонт-на-покриви-${slug}`,
      lastModified: new Date('2025-06-01'),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }
  })

  const speshenCityPages = cities.map(city => ({
    url: `${baseUrl}/speshen-remont-na-pokrivi/${city}`,
    lastModified: new Date('2025-06-01'),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  const remontVGradPages = cities.map(city => ({
    url: `${baseUrl}/remont-v-grad/${city}`,
    lastModified: new Date('2025-06-01'),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticPages, ...servicePages, ...partialRepairCityPages, ...blogPages, ...cityPages, ...speshenCityPages, ...remontVGradPages]
}
