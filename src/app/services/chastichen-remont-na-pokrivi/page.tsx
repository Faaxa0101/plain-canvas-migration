import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Phone, CheckCircle2, ShieldCheck, ArrowRight, MapPin, Clock, Search, Wrench } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Частичен Ремонт на Покриви – Диагностика и Цени 2026 | Ирис Билд',
    description: 'Частичен ремонт на покриви в цяла България. Термографска диагностика, локална интервенция без ненужно разкриване. Спестете до 70% vs. пълна подмяна. Безплатен оглед: 0892 041 499.',
    keywords: ['частичен ремонт на покриви', 'кърпене на покрив', 'локален ремонт покрив', 'теч от покрив диагностика', 'частичен покривен ремонт цени'],
    alternates: {
        canonical: 'https://pokrivniteremonti.com/services/chastichen-remont-na-pokrivi',
    },
};

const CITIES = [
    { slug: 'частичен-ремонт-на-покриви-асеновград', name: 'Асеновград' },
    { slug: 'частичен-ремонт-на-покриви-белослав', name: 'Белослав' },
    { slug: 'частичен-ремонт-на-покриви-берковица', name: 'Берковица' },
    { slug: 'частичен-ремонт-на-покриви-благоевград', name: 'Благоевград' },
    { slug: 'частичен-ремонт-на-покриви-божурище', name: 'Божурище' },
    { slug: 'частичен-ремонт-на-покриви-ботевград', name: 'Ботевград' },
    { slug: 'частичен-ремонт-на-покриви-бургас', name: 'Бургас' },
    { slug: 'частичен-ремонт-на-покриви-варна', name: 'Варна' },
    { slug: 'частичен-ремонт-на-покриви-велико-търново', name: 'Велико Търново' },
    { slug: 'частичен-ремонт-на-покриви-велинград', name: 'Велинград' },
    { slug: 'частичен-ремонт-на-покриви-видин', name: 'Видин' },
    { slug: 'частичен-ремонт-на-покриви-враца', name: 'Враца' },
    { slug: 'частичен-ремонт-на-покриви-габрово', name: 'Габрово' },
    { slug: 'частичен-ремонт-на-покриви-гоце-делчев', name: 'Гоце Делчев' },
    { slug: 'частичен-ремонт-на-покриви-девня', name: 'Девня' },
    { slug: 'частичен-ремонт-на-покриви-димитровград', name: 'Димитровград' },
    { slug: 'частичен-ремонт-на-покриви-добрич', name: 'Добрич' },
    { slug: 'частичен-ремонт-на-покриви-дупница', name: 'Дупница' },
    { slug: 'частичен-ремонт-на-покриви-елин-пелин', name: 'Елин Пелин' },
    { slug: 'частичен-ремонт-на-покриви-ихтиман', name: 'Ихтиман' },
    { slug: 'частичен-ремонт-на-покриви-казанлък', name: 'Казанлък' },
    { slug: 'частичен-ремонт-на-покриви-карлово', name: 'Карлово' },
    { slug: 'частичен-ремонт-на-покриви-козлодуй', name: 'Козлодуй' },
    { slug: 'частичен-ремонт-на-покриви-костинброд', name: 'Костинброд' },
    { slug: 'частичен-ремонт-на-покриви-кричим', name: 'Кричим' },
    { slug: 'частичен-ремонт-на-покриви-кърджали', name: 'Кърджали' },
    { slug: 'частичен-ремонт-на-покриви-кюстендил', name: 'Кюстендил' },
    { slug: 'частичен-ремонт-на-покриви-ловеч', name: 'Ловеч' },
    { slug: 'частичен-ремонт-на-покриви-лом', name: 'Лом' },
    { slug: 'частичен-ремонт-на-покриви-мездра', name: 'Мездра' },
    { slug: 'частичен-ремонт-на-покриви-монтана', name: 'Монтана' },
    { slug: 'частичен-ремонт-на-покриви-нови-пазар', name: 'Нови Пазар' },
    { slug: 'частичен-ремонт-на-покриви-омуртаг', name: 'Омуртаг' },
    { slug: 'частичен-ремонт-на-покриви-пазарджик', name: 'Пазарджик' },
    { slug: 'частичен-ремонт-на-покриви-панагюрище', name: 'Панагюрище' },
    { slug: 'частичен-ремонт-на-покриви-перник', name: 'Перник' },
    { slug: 'частичен-ремонт-на-покриви-пещера', name: 'Пещера' },
    { slug: 'частичен-ремонт-на-покриви-плевен', name: 'Плевен' },
    { slug: 'частичен-ремонт-на-покриви-пловдив', name: 'Пловдив' },
    { slug: 'частичен-ремонт-на-покриви-поморие', name: 'Поморие' },
    { slug: 'частичен-ремонт-на-покриви-попово', name: 'Попово' },
    { slug: 'частичен-ремонт-на-покриви-провадия', name: 'Провадия' },
    { slug: 'частичен-ремонт-на-покриви-първомай', name: 'Първомай' },
    { slug: 'частичен-ремонт-на-покриви-раднево', name: 'Раднево' },
    { slug: 'частичен-ремонт-на-покриви-радомир', name: 'Радомир' },
    { slug: 'частичен-ремонт-на-покриви-разград', name: 'Разград' },
    { slug: 'частичен-ремонт-на-покриви-раковски', name: 'Раковски' },
    { slug: 'частичен-ремонт-на-покриви-русе', name: 'Русе' },
    { slug: 'частичен-ремонт-на-покриви-самоков', name: 'Самоков' },
    { slug: 'частичен-ремонт-на-покриви-сандански', name: 'Сандански' },
    { slug: 'частичен-ремонт-на-покриви-свиленград', name: 'Свиленград' },
    { slug: 'частичен-ремонт-на-покриви-свищов', name: 'Свищов' },
    { slug: 'частичен-ремонт-на-покриви-севлиево', name: 'Севлиево' },
    { slug: 'частичен-ремонт-на-покриви-септември', name: 'Септември' },
    { slug: 'частичен-ремонт-на-покриви-силистра', name: 'Силистра' },
    { slug: 'частичен-ремонт-на-покриви-симитли', name: 'Симитли' },
    { slug: 'частичен-ремонт-на-покриви-сливен', name: 'Сливен' },
    { slug: 'частичен-ремонт-на-покриви-смолян', name: 'Смолян' },
    { slug: 'частичен-ремонт-на-покриви-сопот', name: 'Сопот' },
    { slug: 'частичен-ремонт-на-покриви-софия', name: 'София' },
    { slug: 'частичен-ремонт-на-покриви-стара-загора', name: 'Стара Загора' },
    { slug: 'частичен-ремонт-на-покриви-троян', name: 'Троян' },
    { slug: 'частичен-ремонт-на-покриви-търговище', name: 'Търговище' },
    { slug: 'частичен-ремонт-на-покриви-хасково', name: 'Хасково' },
    { slug: 'частичен-ремонт-на-покриви-червен-бряг', name: 'Червен Бряг' },
    { slug: 'частичен-ремонт-на-покриви-чирпан', name: 'Чирпан' },
    { slug: 'частичен-ремонт-на-покриви-шумен', name: 'Шумен' },
    { slug: 'частичен-ремонт-на-покриви-ямбол', name: 'Ямбол' },
];

const schemaJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Частичен Ремонт на Покриви',
    provider: {
        '@type': 'RoofingContractor',
        name: 'Ирис Билд Инженеринг',
        url: 'https://pokrivniteremonti.com',
        telephone: '+359892041499',
        areaServed: 'България',
    },
    description: 'Частичен ремонт на покриви с термографска диагностика. Локална интервенция само в засегнатата зона.',
    areaServed: 'България',
    hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Частичен Ремонт',
        itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Подмяна на керемиди' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Кърпеж на хидроизолация' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Ремонт около комин' } },
        ],
    },
};

export default function ChastichenRemontHubPage() {
    return (
        <div className="min-h-screen bg-white">
            <Header />

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
            />

            {/* Hero */}
            <div className="pt-28 sm:pt-32 pb-16 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#efc802]/5 rounded-full blur-[140px] translate-x-1/3 -translate-y-1/3 pointer-events-none" />
                <div className="container mx-auto px-4 relative z-10">
                    {/* Breadcrumb */}
                    <nav className="flex items-center gap-2 text-slate-500 text-xs font-black uppercase tracking-widest mb-8">
                        <Link href="/" className="hover:text-[#efc802] transition-colors">Начало</Link>
                        <span>/</span>
                        <Link href="/services" className="hover:text-[#efc802] transition-colors">Услуги</Link>
                        <span>/</span>
                        <span className="text-[#efc802]">Частичен Ремонт</span>
                    </nav>
                    <div className="max-w-4xl">
                        <span className="bg-[#efc802] text-black px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 inline-block">Услуга</span>
                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-6 leading-[1.05]">
                            Частичен<br />Ремонт на<br />
                            <span className="text-[#efc802]">Покриви</span>
                        </h1>
                        <p className="text-slate-300 text-lg sm:text-xl font-medium max-w-2xl leading-relaxed mb-10">
                            Термографска диагностика, точна локализация на течове, локална интервенция без ненужно разкриване. Спестете до 70% спрямо пълна подмяна.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a href="tel:+359892041499" className="inline-flex items-center justify-center gap-3 bg-[#efc802] text-black px-10 py-5 rounded-2xl font-black text-xl hover:scale-105 transition-all">
                                <Phone className="w-6 h-6" /> 0892 041 499
                            </a>
                            <Link href="/kontakti" className="inline-flex items-center justify-center gap-3 bg-white/10 text-white border border-white/20 px-10 py-5 rounded-2xl font-black text-xl hover:bg-white/20 transition-all">
                                БЕЗПЛАТЕН ОГЛЕД <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Why partial */}
            <section className="py-20">
                <div className="container mx-auto px-4 max-w-5xl">
                    <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-8 border-l-8 border-[#efc802] pl-6">Кога е правилният избор?</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                        {[
                            { ok: true, text: 'Покривът е по-млад от 15–20 години' },
                            { ok: true, text: 'Повредата е локализирана на под 25% от площта' },
                            { ok: true, text: 'Незасегнатата хидроизолация е в добро состояние' },
                            { ok: true, text: 'Гредоредът не показва признаци на гниене' },
                            { ok: false, text: 'Покривът е кърпен повече от 2 пъти на едно място' },
                            { ok: false, text: 'Над 40% от повърхността е компрометирана' },
                        ].map(({ ok, text }) => (
                            <div key={text} className={`flex items-center gap-3 rounded-xl p-4 border ${ok ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
                                <span className={`text-lg font-black ${ok ? 'text-green-500' : 'text-red-500'}`}>{ok ? '✓' : '✗'}</span>
                                <span className="text-sm font-bold text-slate-800">{text}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How we work */}
            <section className="py-20 bg-slate-50">
                <div className="container mx-auto px-4 max-w-5xl">
                    <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-8 border-l-8 border-[#efc802] pl-6">Нашият процес</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { icon: Search, step: '01', title: 'Термографски анализ', desc: 'Инфрачервена камера картографира влажните зони без разкриване.' },
                            { icon: Wrench, step: '02', title: 'Точна диагностика', desc: 'Писмен доклад с карта на засегнатите зони и препоръка.' },
                            { icon: CheckCircle2, step: '03', title: 'Локална интервенция', desc: 'Разкриваме само засегнатата зона. Без ненужни разходи.' },
                            { icon: ShieldCheck, step: '04', title: '10г. Гаранция', desc: 'Писмена гаранция за ремонтираната зона след завършване.' },
                        ].map(({ icon: Icon, step, title, desc }) => (
                            <div key={step} className="bg-white rounded-[1.5rem] p-6 border border-slate-100 text-center">
                                <div className="w-12 h-12 bg-[#efc802] rounded-xl flex items-center justify-center mx-auto mb-4 text-sm font-black text-black">{step}</div>
                                <Icon className="w-5 h-5 text-[#efc802] mx-auto mb-3" />
                                <h3 className="font-black text-slate-900 uppercase tracking-tight text-sm mb-2">{title}</h3>
                                <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Cities grid */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-[10px] font-black uppercase tracking-widest text-[#efc802]">Покриваме цяла България</span>
                        <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mt-2">Частичен Ремонт по Градове</h2>
                        <p className="text-slate-500 text-lg font-medium mt-4 max-w-xl mx-auto">Изберете Вашия град за конкретна информация, цени и специфики.</p>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
                        {CITIES.map(({ slug, name }) => (
                            <Link
                                key={slug}
                                href={`/services/chastichen-remont-na-pokrivi/${slug}`}
                                className="group flex items-center gap-3 bg-slate-50 hover:bg-[#efc802] rounded-2xl p-4 border border-slate-100 hover:border-[#efc802] transition-all duration-300"
                            >
                                <MapPin className="w-4 h-4 text-[#efc802] group-hover:text-black shrink-0 transition-colors" />
                                <span className="text-sm font-black text-slate-800 group-hover:text-black uppercase tracking-tight">{name}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Related services */}
            <section className="py-20 bg-slate-900">
                <div className="container mx-auto px-4 max-w-4xl text-center">
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-8">Свързани Услуги</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {[
                            { href: '/services/remont-na-pokrivi', label: 'Пълен ремонт на покриви' },
                            { href: '/services/hidroizolacia', label: 'Хидроизолация' },
                            { href: '/speshen-remont-na-pokrivi', label: 'Спешен ремонт 24/7' },
                        ].map(({ href, label }) => (
                            <Link key={href} href={href} className="flex items-center justify-center gap-3 bg-white/10 hover:bg-[#efc802] text-white hover:text-black rounded-xl p-4 font-black text-sm uppercase tracking-widest transition-all">
                                {label} <ArrowRight className="w-4 h-4" />
                            </Link>
                        ))}
                    </div>
                    <div className="mt-12">
                        <a href="tel:+359892041499" className="inline-flex items-center justify-center gap-3 bg-[#efc802] text-black px-10 py-5 rounded-2xl font-black text-xl hover:scale-105 transition-all">
                            <Phone className="w-6 h-6" /> 0892 041 499
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
