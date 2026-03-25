
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Calendar, User, ArrowRight, Clock, Search, BookOpen } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Блог за Ремонт на Покриви - Експертни Съвети и Цени 2026 | ИРИС БИЛД",
    description: "Професионални съвети за ремонт на покриви в София, Пловдив, Варна и страната. Научете всичко за цените, материалите и хидроизолацията от лидерите в бранша.",
    keywords: ["блог ремонт на покриви", "съвети за покрив", "ремонт на покриви софия блог", "цени покриви 2026", "хидроизолация съвети", "майстор покриви пловдив", "ремонт на покриви варна", "ремонт на покриви бургас"],
    alternates: {
        canonical: 'https://pokrivniteremonti.com/blog',
    },
};

const POSTS = [
    {
        slug: 'remont-na-pokrivi-pernik-expert-guide-2026',
        title: 'Ремонт на покриви Перник: Пълно ръководство за 2026 – Цени, Майстори и Технологии',
        excerpt: 'Търсите майстор за ремонт на покриви в Перник? Вижте най-изчерпателното ръководство за пазара в Перник – от кв. Изток до центъра. Всичко за цените и материалите.',
        date: '18 Март, 2026',
        category: 'Ремонт на покриви',
        readTime: '58 мин'
    },
    {
        slug: 'pernik-pokrivi-hidroizolacia-technical-analysis',
        title: 'Хидроизолация и Ремонт на Покриви в Перник: Как да защитите дома si от вятър и течове?',
        excerpt: 'Специфики на покривните ремонти в Перник. Защо вятърът е фактор в кв. Тева и коя хидроизолация издържа най-дълго в индустриалните зони?',
        date: '18 Март, 2026',
        category: 'Хидроизолация',
        readTime: '54 мин'
    },
    {
        slug: 'inovacii-v-remonta-na-pokrivi-dronove-i-izkustven-intelekt',
        title: 'Иновации в ремонт на покриви 2026: Дронове, Термография и Изкуствен Интелект',
        excerpt: 'Как технологиите променят ремонта на покриви в Пловдив и Варна? Научете за лазерното сканиране и AI диагностиката, които пестят време и пари.',
        date: '17 Март, 2026',
        category: 'Иновации',
        readTime: '55 мин'
    },
    {
        slug: 'smart-materiali-za-pokrivi-nano-tehnologii-i-samovyzstanoviavane',
        title: 'Смарт материали за покриви: Нано-технологии и самовъзстановяващи се мембрани',
        excerpt: 'Бъдещето на покривите в Плевен и Самоков. Открийте материалите, които сами запълват пукнатини и издържат на екстремни температурни амплитуди.',
        date: '17 Март, 2026',
        category: 'Материали',
        readTime: '52 мин'
    },
    {
        slug: 'ekologichni-inovacii-v-remonta-na-pokrivi-zeleni-reshenia',
        title: 'Екологични иновации в ремонта на покриви: Зелени покриви и енергийна ефективност',
        excerpt: 'Как да превърнете покрива si в Пловдив или Варна в еко-система? Пълно ръководство за енергийна ефективност и устойчиво строителство.',
        date: '16 Март, 2026',
        category: 'Еко-решения',
        readTime: '50 мин'
    },
    {
        slug: 'remont-na-pokrivi-sofia-expert-guide-2026',
        title: 'Ремонт на покриви София: Пълно ръководство за 2026 – Цени, Майстори и Технологии',
        excerpt: 'Търсите ремонт на покриви в София? Вижте най-изчерпателното ръководство за столичния пазар. От цени в Лозенец до хидроизолация в Младост – всичко, което трябва да знаете.',
        date: '15 Март, 2026',
        category: 'Ремонт на покриви',
        readTime: '45 мин'
    },
    {
        slug: 'remont-na-pokrivi-plovdiv-expert-guide-2026',
        title: 'Ремонт на покриви Пловдив: Как да защитите дома si от жегите и течовете?',
        excerpt: 'Пловдив изисква специфичен подход към покривите поради екстремните температури. Научете защо течната гума е хит в Тракия и какви са цените за ремонт в Кючук Париж.',
        date: '15 Март, 2026',
        category: 'Ремонт на покриви',
        readTime: '42 мин'
    },
    {
        slug: 'montaj-i-poddrujka-na-pokrivni-prozorci-velux-v-bulgaria',
        title: 'Монтаж и поддръжка на покривни прозорци: Пълно ръководство за 2026',
        excerpt: 'Покривните прозорци Velux и Roto трансформират тъмните тавани в светли мансарди. Научете всичко за монтажа, хидроизолацията и цените в София, Пловдив и Варна.',
        date: '14 Март, 2026',
        category: 'Надстройка на тавани',
        readTime: '35 мин'
    },
    {
        slug: 'solarni-paneli-vyrhu-pokriva-montaj-i-hidroizolacia',
        title: 'Монтаж на соларни панели върху покрива: Как да запазим хидроизолацията?',
        excerpt: 'Инсталирането на фотоволтаици е бъдещето, но как да го направим без да повредим покрива? Експертни съвети за монтаж върху керемиди и хидроизолация в България.',
        date: '14 Март, 2026',
        category: 'Иновации',
        readTime: '32 мин'
    },
    {
        slug: 'toploizolacia-na-pokriva-kak-da-spestim-ot-smetki',
        title: 'Топлоизолация на покрива: Как да спестите до 30% от сметките през 2026',
        excerpt: 'Знаете ли, че над 25% от топлината в една къща се губи през покрива? Правилната топлоизолация в София и Пловдив е най-лесният начин да намалите сметките si.',
        date: '13 Март, 2026',
        category: 'Съвети',
        readTime: '25 мин'
    },
    {
        slug: 'bitumni-shindli-vs-metalni-keremidi-sravnenie',
        title: 'Битумни шиндли vs Метални керемиди: Пълно сравнение за 2026',
        excerpt: 'Разберете разликите между битумни шиндли и метални керемиди. Кое покритие е по-издръжливо за климата във Варна и Бургас?',
        date: '12 Март, 2026',
        category: 'Нови покриви',
        readTime: '22 мин'
    },
    {
        slug: 'proletna-inspektziia-na-pokriva-spisuk',
        title: 'Пролетна инспекция на покрива: Пълен списък за 2026',
        excerpt: 'След зимата покривът има нужда от преглед. Вижте нашия списък за проверка в София и Враца, за да хванете проблемите рано.',
        date: '11 Март, 2026',
        category: 'Съвети',
        readTime: '20 мин'
    },
    {
        slug: 'pochistvane-na-ulutzi-esen-vajnost',
        title: 'Защо почистването на улуците е критично за покрива ви',
        excerpt: 'Запушените улуци са основна причина за течове през зимата. Не чакайте първия сняг в София или Пловдив.',
        date: '10 Март, 2026',
        category: 'Тенекеджийски услуги',
        readTime: '18 мин'
    },
    {
        slug: 'zashtita-na-pokriva-ot-silni-vetrove-i-buri',
        title: 'Защита на покрива от силни ветрове и бури: Технически решения',
        excerpt: 'Силните пориви на вятъра могат буквално да "отлепят" покрива. Научете как да го закрепите здраво в Сливен и Добрич.',
        date: '08 Март, 2026',
        category: 'Ремонт на покриви',
        readTime: '20 мин'
    },
    {
        slug: 'kak-letnite-jegi-vliiat-na-pokriva',
        title: 'Как летните жеги влияят на вашия покрив (2026)',
        excerpt: 'Високите температури в Пловдив и Сандански могат да "изпекат" вашата хидроизолация. Вижте как да удължите живота на покрива si.',
        date: '06 Март, 2026',
        category: 'Хидроизолация',
        readTime: '22 мин'
    },
    {
        slug: 'poddrujka-na-pokriva-prez-zimata-ledeni-visulki',
        title: 'Поддръжка на покрива през зимата: Превенция на ледени язовири',
        excerpt: 'Зимата в София и Перник е истинско изпитание за покрива. Научете как да предотвратите образуването на ледени язовири.',
        date: '04 Март, 2026',
        category: 'Съвети',
        readTime: '25 мин'
    },
    {
        slug: 'remont-na-pokrivi-sled-gradushka-kakvo-da-pravim',
        title: 'Ремонт на покриви после градушка: Пълен наръчник (2026)',
        excerpt: 'Градушката може да нанесе невидими щети по вашия покрив. Научете как да инспектирате конструкцията в Пловдив и Враца.',
        date: '02 Март, 2026',
        category: 'Ремонт на покриви',
        readTime: '25 мин'
    },
    {
        slug: 'kak-da-sprem-tech-ot-pokriva-vremenno-i-traino',
        title: 'Как да спрем теч от покрива: Временни и трайни решения',
        excerpt: 'При внезапен теч всяка минута е ценна. Вижте как да реагирате веднага и защо професионалната хидроизолация в София е решението.',
        date: '02 Март, 2026',
        category: 'Хидроизолация',
        readTime: '22 мин'
    },
    {
        slug: 'sravnenie-na-keremidi-bramac-tondach-ili-kebe',
        title: 'Брамак, Тондах или Кебе: Кои са най-добрите керемиди за България?',
        excerpt: 'Подробно сравнение на водещите марки керемиди на пазара. Предимства и недостатъци за вашия нов покрив в София или Пловдив.',
        date: '02 Март, 2026',
        category: 'Нови покриви',
        readTime: '20 мин'
    }
];

export default function BlogPage() {
    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            <div className="pt-28 sm:pt-32 pb-12 sm:pb-20 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-[#efc802]/10 rounded-full blur-[80px] sm:blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] sm:text-[10px] font-black tracking-widest uppercase text-[#efc802] mb-6">Експертно мнение</span>
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4 leading-tight">
                        Блог и Съвети за Покриви
                    </h1>
                    <p className="text-slate-400 text-sm sm:text-lg font-medium max-w-2xl mx-auto leading-relaxed">
                        Над 100 експертни статии за ремонт на покриви в София, Пловдив, Варна, Бургас и страната. Най-големият технически архив в България.
                    </p>
                </div>
            </div>

            <section className="py-12 sm:py-24">
                <div className="container mx-auto px-4">
                    {/* Search / Filter bar placeholder */}
                    <div className="mb-16 max-w-xl mx-auto">
                        <div className="relative group">
                            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-[#efc802] transition-colors" />
                            <input 
                                type="text" 
                                placeholder="Търси статия или град..." 
                                className="w-full bg-white border border-slate-200 py-5 pl-16 pr-8 rounded-full shadow-lg focus:ring-2 focus:ring-[#efc802] focus:border-transparent outline-none transition-all font-bold text-sm"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
                        {POSTS.map((post) => (
                            <article key={post.slug} className="bg-white rounded-[2.5rem] sm:rounded-[3rem] overflow-hidden shadow-xl border border-slate-100 group flex flex-col h-full hover:shadow-2xl transition-all duration-500">
                                <div className="p-10 sm:p-12 flex flex-col flex-grow">
                                    <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                                        <span className="bg-[#efc802]/10 text-[#efc802] px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                                            {post.category}
                                        </span>
                                        <div className="flex items-center gap-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                                            <div className="flex items-center gap-1.5">
                                                <Calendar className="w-3.5 h-3.5 text-[#efc802]" /> {post.date}
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <Clock className="w-3.5 h-3.5 text-[#efc802]" /> {post.readTime}
                                            </div>
                                        </div>
                                    </div>
                                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-6 group-hover:text-[#efc802] transition-colors leading-tight uppercase tracking-tighter">
                                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                                    </h2>
                                    <p className="text-slate-500 text-sm sm:text-base font-medium mb-10 leading-relaxed line-clamp-4">
                                        {post.excerpt}
                                    </p>
                                    <div className="mt-auto pt-8 border-t border-slate-50 flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                                            <User className="w-3.5 h-3.5 text-[#efc802]" /> Ирис Билд
                                        </div>
                                        <Link 
                                            href={`/blog/${post.slug}`} 
                                            className="inline-flex items-center gap-2 text-slate-900 font-black text-xs sm:text-sm uppercase tracking-widest hover:text-[#efc802] transition-colors"
                                        >
                                            ПРОЧЕТИ <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                    
                    {/* Pagination placeholder */}
                    <div className="mt-20 flex justify-center items-center gap-4">
                        <button className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center font-black hover:bg-[#efc802] transition-colors shadow-lg">1</button>
                        <button className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center font-black hover:bg-[#efc802] transition-colors shadow-lg">2</button>
                        <button className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center font-black hover:bg-[#efc802] transition-colors shadow-lg">3</button>
                        <span className="font-black text-slate-400 px-2">...</span>
                        <button className="px-8 h-12 rounded-2xl bg-slate-900 text-white font-black text-xs uppercase tracking-widest hover:bg-[#efc802] hover:text-black transition-all shadow-xl">Следваща</button>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
