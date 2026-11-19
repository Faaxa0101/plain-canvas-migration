
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  async redirects() {
    return [
      // Legacy pre-Next.js static pages still shown by Google (GSC data) — preserve equity
      {
        source: '/remont-pokrivi.html',
        destination: '/services/remont-na-pokrivi',
        statusCode: 301,
      },
      {
        source: '/kontakti.html',
        destination: '/kontakti',
        statusCode: 301,
      },
      {
        source: '/ceni-pokrivi.html',
        destination: '/ceni',
        statusCode: 301,
      },
      {
        source: '/galeria-pokrivi.html',
        destination: '/galeria',
        statusCode: 301,
      },
      {
        source: '/remont',
        destination: '/za-nas',
        statusCode: 301,
      },
      {
        source: '/og-image.jpg',
        destination: '/images/remont-pokrivi-a2.jpg',
        permanent: false,
      },
      // Old Latin-slug gradove URLs → new Cyrillic-prefix URLs (301s for Google's indexed pages)
      { source: '/gradove/sofia', destination: '/gradove/ремонт-на-покриви-софия', statusCode: 301 },
      { source: '/gradove/plovdiv', destination: '/gradove/ремонт-на-покриви-пловдив', statusCode: 301 },
      { source: '/gradove/varna', destination: '/gradove/ремонт-на-покриви-варна', statusCode: 301 },
      { source: '/gradove/burgas', destination: '/gradove/ремонт-на-покриви-бургас', statusCode: 301 },
      { source: '/gradove/ruse', destination: '/gradove/ремонт-на-покриви-русе', statusCode: 301 },
      { source: '/gradove/stara-zagora', destination: '/gradove/ремонт-на-покриви-стара-загора', statusCode: 301 },
      { source: '/gradove/pleven', destination: '/gradove/ремонт-на-покриви-плевен', statusCode: 301 },
      { source: '/gradove/sliven', destination: '/gradove/ремонт-на-покриви-сливен', statusCode: 301 },
      { source: '/gradove/dobrich', destination: '/gradove/ремонт-на-покриви-добрич', statusCode: 301 },
      { source: '/gradove/shumen', destination: '/gradove/ремонт-на-покриви-шумен', statusCode: 301 },
      { source: '/gradove/pernik', destination: '/gradove/ремонт-на-покриви-перник', statusCode: 301 },
      { source: '/gradove/haskovo', destination: '/gradove/ремонт-на-покриви-хасково', statusCode: 301 },
      { source: '/gradove/yambol', destination: '/gradove/ремонт-на-покриви-ямбол', statusCode: 301 },
      { source: '/gradove/pazardjik', destination: '/gradove/ремонт-на-покриви-пазарджик', statusCode: 301 },
      { source: '/gradove/blagoevgrad', destination: '/gradove/ремонт-на-покриви-благоевград', statusCode: 301 },
      { source: '/gradove/veliko-turnovo', destination: '/gradove/ремонт-на-покриви-велико-търново', statusCode: 301 },
      { source: '/gradove/vraca', destination: '/gradove/ремонт-на-покриви-враца', statusCode: 301 },
      { source: '/gradove/gabrovo', destination: '/gradove/ремонт-на-покриви-габрово', statusCode: 301 },
      { source: '/gradove/vidin', destination: '/gradove/ремонт-на-покриви-видин', statusCode: 301 },
      { source: '/gradove/montana', destination: '/gradove/ремонт-на-покриви-монтана', statusCode: 301 },
      { source: '/gradove/kyustendil', destination: '/gradove/ремонт-на-покриви-кюстендил', statusCode: 301 },
      { source: '/gradove/kurdjali', destination: '/gradove/ремонт-на-покриви-кърджали', statusCode: 301 },
      { source: '/gradove/lovech', destination: '/gradove/ремонт-на-покриви-ловеч', statusCode: 301 },
      { source: '/gradove/silistra', destination: '/gradove/ремонт-на-покриви-силистра', statusCode: 301 },
      { source: '/gradove/razgrad', destination: '/gradove/ремонт-на-покриви-разград', statusCode: 301 },
      { source: '/gradove/smolyan', destination: '/gradove/ремонт-на-покриви-смолян', statusCode: 301 },
      { source: '/gradove/turgovishte', destination: '/gradove/ремонт-на-покриви-търговище', statusCode: 301 },
      { source: '/gradove/dupnica', destination: '/gradove/ремонт-на-покриви-дупница', statusCode: 301 },
      { source: '/gradove/kazanluk', destination: '/gradove/ремонт-на-покриви-казанлък', statusCode: 301 },
      { source: '/gradove/asenovgrad', destination: '/gradove/ремонт-на-покриви-асеновград', statusCode: 301 },
      { source: '/gradove/dimitrovgrad', destination: '/gradove/ремонт-на-покриви-димитровград', statusCode: 301 },
      { source: '/gradove/sandanski', destination: '/gradove/ремонт-на-покриви-сандански', statusCode: 301 },
      { source: '/gradove/samokov', destination: '/gradove/ремонт-на-покриви-самоков', statusCode: 301 },
      { source: '/gradove/lom', destination: '/gradove/ремонт-на-покриви-лом', statusCode: 301 },
      { source: '/gradove/svishtov', destination: '/gradove/ремонт-на-покриви-свищов', statusCode: 301 },
      { source: '/gradove/troyan', destination: '/gradove/ремонт-на-покриви-троян', statusCode: 301 },
      { source: '/gradove/velingrad', destination: '/gradove/ремонт-на-покриви-велинград', statusCode: 301 },
      { source: '/gradove/botevgrad', destination: '/gradove/ремонт-на-покриви-ботевград', statusCode: 301 },
      { source: '/gradove/goce-delchev', destination: '/gradove/ремонт-на-покриви-гоце-делчев', statusCode: 301 },
      { source: '/gradove/peshtera', destination: '/gradove/ремонт-на-покриви-пещера', statusCode: 301 },
      { source: '/gradove/karlovo', destination: '/gradove/ремонт-на-покриви-карлово', statusCode: 301 },
      { source: '/gradove/svilengrad', destination: '/gradove/ремонт-на-покриви-свиленград', statusCode: 301 },
      { source: '/gradove/panagyurishte', destination: '/gradove/ремонт-на-покриви-панагюрище', statusCode: 301 },
      { source: '/gradove/chirpan', destination: '/gradove/ремонт-на-покриви-чирпан', statusCode: 301 },
      { source: '/gradove/popovo', destination: '/gradove/ремонт-на-покриви-попово', statusCode: 301 },
      { source: '/gradove/rakovski', destination: '/gradove/ремонт-на-покриви-раковски', statusCode: 301 },
      { source: '/gradove/radomir', destination: '/gradove/ремонт-на-покриви-радомир', statusCode: 301 },
      { source: '/gradove/purvomay', destination: '/gradove/ремонт-на-покриви-първомай', statusCode: 301 },
      { source: '/gradove/berkovica', destination: '/gradove/ремонт-на-покриви-берковица', statusCode: 301 },
      { source: '/gradove/radnevo', destination: '/gradove/ремонт-на-покриви-раднево', statusCode: 301 },
      { source: '/gradove/pomorie', destination: '/gradove/ремонт-на-покриви-поморие', statusCode: 301 },
      { source: '/gradove/provadiya', destination: '/gradove/ремонт-на-покриви-провадия', statusCode: 301 },
      { source: '/gradove/novi-pazar', destination: '/gradove/ремонт-на-покриви-нови-пазар', statusCode: 301 },
      { source: '/gradove/cherven-bryag', destination: '/gradove/ремонт-на-покриви-червен-бряг', statusCode: 301 },
      { source: '/gradove/kozloduy', destination: '/gradove/ремонт-на-покриви-козлодуй', statusCode: 301 },
      { source: '/gradove/sevlievo', destination: '/gradove/ремонт-на-покриви-севлиево', statusCode: 301 },
      { source: '/gradove/mezdra', destination: '/gradove/ремонт-на-покриви-мездра', statusCode: 301 },
      { source: '/gradove/ihtiman', destination: '/gradove/ремонт-на-покриви-ихтиман', statusCode: 301 },
      { source: '/gradove/omurtag', destination: '/gradove/ремонт-на-покриви-омуртаг', statusCode: 301 },
      { source: '/gradove/simitli', destination: '/gradove/ремонт-на-покриви-симитли', statusCode: 301 },
      { source: '/gradove/septemvri', destination: '/gradove/ремонт-на-покриви-септември', statusCode: 301 },
      { source: '/gradove/sopot', destination: '/gradove/ремонт-на-покриви-сопот', statusCode: 301 },
      { source: '/gradove/krichim', destination: '/gradove/ремонт-на-покриви-кричим', statusCode: 301 },
      { source: '/gradove/beloslav', destination: '/gradove/ремонт-на-покриви-белослав', statusCode: 301 },
      { source: '/gradove/devnya', destination: '/gradove/ремонт-на-покриви-девня', statusCode: 301 },
      { source: '/gradove/bojurishte', destination: '/gradove/ремонт-на-покриви-божурище', statusCode: 301 },
      { source: '/gradove/kostinbrod', destination: '/gradove/ремонт-на-покриви-костинброд', statusCode: 301 },
      { source: '/gradove/elin-pelin', destination: '/gradove/ремонт-на-покриви-елин-пелин', statusCode: 301 },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/ремонт-на-покриви-в-:grad',
        destination: '/remont-v-grad/:grad',
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.ibb.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
