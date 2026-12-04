import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, User, ArrowRight, Clock } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Блог за Ремонт на Покриви - Експертни Съвети и Цени 2026",
    description: "Над 30 професионални статии за ремонт на покриви в София, Пловдив, Варна и цяла България. Технически анализи, цени и иновации.",
    keywords: ["блог ремонт на покриви", "съвети за покрив", "цени покриви 2026", "хидроизолация съвети", "майстор покриви пловдив", "ремонт на покриви софия блог"],
    alternates: {
        canonical: 'https://pokrivniteremonti.com/blog',
    },
    openGraph: {
        title: "Блог за Ремонт на Покриви - Експертни Съвети и Цени 2026",
        description: "Над 30 професионални статии за ремонт на покриви in София, Пловдив, Варна и цяла България. Технически анализи, цени и иновации.",
        url: 'https://pokrivniteremonti.com/blog',
        siteName: 'Покривни Ремонти | ИРИС БИЛД',
        locale: 'bg_BG',
        type: 'website',
        images: [{ url: 'https://pokrivniteremonti.com/og-image.jpg', width: 1200, height: 630, alt: 'Блог за ремонт на покриви ИРИС БИЛД' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: "Блог за Ремонт на Покриви",
        description: "Над 30 специализирани статии за ремонта на покриви в България.",
        images: ['https://pokrivniteremonti.com/og-image.jpg'],
    },
};

const POSTS = [
    { slug: 'keremidi-tondach-bramac-kebe-sravnenie', title: 'Керемиди Тондах, Брамак или Кебе: Сравнение и Мнения 2026', excerpt: 'Тондах, Брамак или Кебе? Честно сравнение на трите най-търсени марки керемиди в България – произход, цени, размери, цветове и за кой покрив е подходяща всяка.', date: '4 Декември, 2026', category: 'Материали', readTime: '12 мин', image: 'https://i.ibb.co/zVCMzJ0Y/remont-pokrivi-a2.jpg' },
    { slug: 'remont-na-pokrivi-v-pokraininite-na-sofia-expert-analysis', title: 'Ремонт на покриви в покрайнините на София: Специфики за вилни зони и нови селища', excerpt: 'Особености при ремонт на покриви в покрайнините на София – от Панчарево до Божурище. Технически изисквания за вилни зони.', date: '5 Октомври, 2026', category: 'Експертен анализ', readTime: '20 мин', image: 'https://i.ibb.co/HDR4pdgT/2020-4.jpg' },
    { slug: 'kolko-vreme-otnema-remont-na-pokriv-sofia', title: 'Колко време отнема ремонтът на покрив в София: Пълен график на процеса', excerpt: 'Разберете точно колко време отнема ремонтът на вашия покрив в София. Детайлен график по дни и влиянието на софийския климат.', date: '7 Септември, 2026', category: 'Съвети', readTime: '15 мин', image: 'https://i.ibb.co/HDR4pdgT/2020-4.jpg' },
    { slug: 'remont-na-pokrivi-v-centura-na-sofia-predizvikatelstva', title: 'Ремонт на покриви в Центъра на София: Специфики, разрешителни и логистика', excerpt: 'Предизвикателствата при ремонт на покриви в историческия център на София. Информация за разрешителни и работа в тесни пространства.', date: '14 Септември, 2026', category: 'Експертен анализ', readTime: '18 мин', image: 'https://i.ibb.co/zVCMzJ0Y/remont-pokrivi-a2.jpg' },
    { slug: 'moje-li-da-se-smenia-pokriv-dokato-se-jivee-v-kyshtata', title: 'Може ли да се сменя покрив, докато се живее в къщата?', excerpt: 'Живеенето в дома по време на мащабен ремонт е възможно, но изисква специфичен инженерингов протокол. Вижте как го правим.', date: '28 Юли, 2026', category: 'Съвети', readTime: '25 мин', image: 'https://i.ibb.co/zVCMzJ0Y/remont-pokrivi-a2.jpg' },
    { slug: 'remont-na-pokrivi-sofia-expert-guide-2026', title: 'Ремонт на покриви София: Пълно ръководство за 2026 – Цени и Технологии', excerpt: 'Търсите ремонт на покриви в София? Вижте най-изчерпателното ръководство за столичния пазар – от Лозенец до Младост.', date: '15 Март, 2026', category: 'Ремонт на покриви', readTime: '9 мин', image: 'https://i.ibb.co/zVCMzJ0Y/remont-pokrivi-a2.jpg' },
    { slug: 'remont-na-pokrivi-plovdiv-expert-guide-2026', title: 'Ремонт на покриви Пловдив: Пълно техническо ръководство за 2026', excerpt: 'Пловдив изисква специфичен подход към покривите поради екстремните температури. Пълен технически анализ.', date: '20 Март, 2026', category: 'Ремонт на покриви', readTime: '9 мин', image: 'https://i.ibb.co/KzLfcJFg/2020-5.jpg' },
    { slug: 'chastichen-remont-na-pokrivi-plovdiv-technical-guide', title: 'Частичен ремонт на покриви Пловдив: Кога е възможен и как да спестите?', excerpt: 'Научете всичко за частичния ремонт на покриви в Пловдив. Професионална диагностика на течове и кърпене.', date: '21 Март, 2026', category: 'Технически съвети', readTime: '8 мин', image: 'https://i.ibb.co/HDR4pdgT/2020-4.jpg' },
    { slug: 'chesti-greshki-pri-remont-na-pokrivi-plovdiv-analysis', title: '7 Чести грешки при ремонт на покриви в Пловдив: Експертен анализ', excerpt: 'Избягвайте тези критични грешки при ремонт на покриви. Защо евтините материали разрушават дома ви.', date: '22 Март, 2026', category: 'Експертен анализ', readTime: '9 мин', image: 'https://i.ibb.co/yBkyM6p8/2021-1.jpg' },
    { slug: 'remont-na-pokrivi-pernik-expert-guide-2026', title: 'Ремонт на покриви Перник: Пълно ръководство за 2026', excerpt: 'Търсите майстор в Перник? Вижте спецификата на пазара в Перник – от вятъра в Тева до центъра.', date: '18 Март, 2026', category: 'Ремонт на покриви', readTime: '8 мин', image: 'https://i.ibb.co/Q72784KJ/2021-3.jpg' },
    { slug: 'pernik-pokrivi-hidroizolacia-technical-analysis', title: 'Хидроизолация в Перник: Как да защитите дома си от вятър и течове?', excerpt: 'Специфики на покривните ремонти в Перник. Защо вятърът е фактор и коя хидроизолация издържа най-дълго.', date: '18 Март, 2026', category: 'Хидроизолация', readTime: '8 мин', image: 'https://i.ibb.co/HDnbktB7/remont-pokrivi-a21.jpg' },
    { slug: 'inovacii-v-remonta-na-pokrivi-dronove-i-izkustven-intelekt', title: 'Иновации в ремонт на покриви 2026: Дронове, Термография и AI', excerpt: 'Как технологиите променят ремонта на покриви? Научете за лазерното сканиране и AI диагностиката.', date: '17 Март, 2026', category: 'Иновации', readTime: '8 мин', image: 'https://i.ibb.co/60YQQyQQ/2021-4.jpg' },
    { slug: 'smart-materiali-za-pokrivi-nano-tehnologii-i-samovyzstanoviavane', title: 'Смарт материали за покриви: Нано технологии и самовъзстановяване', excerpt: 'Бъдещето на покривите е тук. Как нано покритията предотвратяват корозия и течове автоматично.', date: '25 Март, 2026', category: 'Технологии', readTime: '8 мин', image: 'https://i.ibb.co/6RHzczVT/remont-pokrivi-a22.jpg' },
    { slug: 'ekologichni-inovacii-v-remonta-na-pokrivi-zeleni-reshenia', title: 'Екологични иновации в ремонта на покриви: Зелени решения', excerpt: 'Как да направите покрива си по-екологичен и енергийно ефективен през 2026 г.', date: '26 Март, 2026', category: 'Екология', readTime: '8 мин', image: 'https://i.ibb.co/pvXVDNL2/remont-pokrivi-a23.jpg' },
    { slug: 'montaj-i-poddrujka-na-pokrivni-prozorci-velux-v-bulgaria', title: 'Монтаж и поддръжка на покривни прозорци Velux в България', excerpt: 'Всичко за светлината в мансардата. Правилен монтаж и хидроизолация на прозорци Velux.', date: '27 Март, 2026', category: 'Монтаж', readTime: '7 мин', image: 'https://i.ibb.co/Q7wJqpDv/2021-5.jpg' },
    { slug: 'solarni-paneli-vyrhu-pokriva-montaj-i-hidroizolacia', title: 'Соларни панели върху покрива: Монтаж и хидроизолация', excerpt: 'Интеграция на фотоволтаици без риск от течове. Технически изисквания към конструкцията.', date: '28 Март, 2026', category: 'Енергия', readTime: '9 мин', image: 'https://i.ibb.co/zVCMzJ0Y/remont-pokrivi-a2.jpg' },
    { slug: 'remont-na-pokrivi-sled-gradushka-kakvo-da-pravim', title: 'Ремонт на покриви после градушка: Първи стъпки и диагностика', excerpt: 'Как да откриете скрити повреди по керемидите след силна градушка. Аварийни мерки.', date: '29 Март, 2026', category: 'Аварии', readTime: '7 мин', image: 'https://i.ibb.co/KcYxCzr0/2021-2.jpg' },
    { slug: 'kak-da-sprem-tech-ot-pokriva-vremenno-i-traino', title: 'Как да спрем теч от покрива временно и трайно: Ръководство', excerpt: 'Практически съвети за спешно спиране на теч до пристигане на професионалния екип.', date: '30 Март, 2026', category: 'Ръководство', readTime: '8 мин', image: 'https://i.ibb.co/HDR4pdgT/2020-4.jpg' },
    { slug: 'sravnenie-na-keremidi-bramac-tondach-ili-kebe', title: 'Сравнение на керемиди: Bramac, Tondach или Kebe?', excerpt: 'Кой материал е най-подходящ за вашия бюджет и климатичен район в България.', date: '31 Март, 2026', category: 'Материали', readTime: '9 мин', image: 'https://i.ibb.co/Q72784KJ/2021-3.jpg' },
    { slug: 'kak-da-izberem-maistor-za-remont-na-pokrivi-v-sofia', title: 'Как да изберем майстор за ремонт на покриви in София?', excerpt: 'Критерии за качество, проверка на референции и значението на писмения договор.', date: '1 Април, 2026', category: 'Съвети', readTime: '7 мин', image: 'https://i.ibb.co/KzLfcJFg/2020-5.jpg' },
    { slug: 'ceni-za-remont-na-pokrivi-2026-kakvo-da-ochakvame', title: 'Цени за ремонт на покриви 2026: Прогнози и фактори', excerpt: 'Анализ на пазара на строителни материали и труд за новия сезон.', date: '2 Април, 2026', category: 'Цени', readTime: '8 мин', image: 'https://i.ibb.co/HDnbktB7/remont-pokrivi-a21.jpg' },
    { slug: 'predimstva-na-metalnite-keremidi-izgrajdane-na-pokriv', title: 'Предимства на металните керемиди при изграждане на покрив', excerpt: 'Защо металните системи са хит при надстройка на тавани и леки конструкции.', date: '3 Април, 2026', category: 'Материали', readTime: '7 мин', image: 'https://i.ibb.co/6RHzczVT/remont-pokrivi-a22.jpg' },
    { slug: 'hidroizolacia-na-pokrivi-zashto-e-vajna-za-doma', title: 'Хидроизолация на покриви: Защо е жизненоважна за дома?', excerpt: 'Влагата като тихият разрушител на бетона и арматурата. Как да я спрем навреме.', date: '4 Април, 2026', category: 'Хидроизолация', readTime: '8 мин', image: 'https://i.ibb.co/pvXVDNL2/remont-pokrivi-a23.jpg' },
    { slug: 'poddrujka-na-pokriva-prez-zimata-ledeni-visulki', title: 'Поддръжка на покрива през зимата: Ледени висулки и сняг', excerpt: 'Как да предотвратите образуването на ледени тапи и опасни висулки в улуците.', date: '5 Април, 2026', category: 'Поддръжка', readTime: '7 мин', image: 'https://i.ibb.co/yBkyM6p8/2021-1.jpg' },
    { slug: 'kak-letnite-jegi-vliiat-na-pokriva', title: 'Как летните жеги влияят на покрива: Термичен шок', excerpt: 'Защо Пловдив и Хасково изискват специални материали con висока точка на омекване.', date: '6 Април, 2026', category: 'Климат', readTime: '7 мин', image: 'https://i.ibb.co/Q7wJqpDv/2021-5.jpg' },
    { slug: 'zashtita-na-pokriva-ot-silni-vetrove-i-buri', title: 'Защита на покрива от силни ветрове и бури: Техники', excerpt: 'Механично фиксиране на керемиди и укрепване на бордове в ветровити райони.', date: '7 Април, 2026', category: 'Сигурност', readTime: '8 мин', image: 'https://i.ibb.co/KcYxCzr0/2021-2.jpg' },
    { slug: 'pochistvane-na-ulutzi-esen-vajnost', title: 'Почистване на улуци през есента: Защо е критично?', excerpt: 'Предотвратете наводнения и повреди по фасадата чрез проста сезонна поддръжка.', date: '8 Април, 2026', category: 'Поддръжка', readTime: '7 мин', image: 'https://i.ibb.co/60YQQyQQ/2021-4.jpg' },
    { slug: 'proletna-inspektziia-na-pokriva-spisuk', title: 'Пролетна инспекция на покрива: Пълен контролен списък', excerpt: 'Какво да проверявате всяка пролет, за да избегнете скъпи ремонти през лятото.', date: '9 Април, 2026', category: 'Поддръжка', readTime: '7 мин', image: 'https://i.ibb.co/Q7wJqpDv/2021-5.jpg' },
    { slug: 'bitumni-shindli-vs-metalni-keremidi-sravnenie', title: 'Битумни шиндли vs Метални керемиди: Сравнение', excerpt: 'Плюсове и минуси на двете най-популярни леки покривни системи.', date: '10 Април, 2026', category: 'Материали', readTime: '8 мин', image: 'https://i.ibb.co/HDR4pdgT/2020-4.jpg' },
    { slug: 'toploizolacia-na-pokriva-kak-da-spestim-ot-smetki', title: 'Топлоизолация на покрива: Как да спестим от сметки за отопление', excerpt: 'Значението на ватата и правилната пароизолация за енергийната ефективност.', date: '11 Април, 2026', category: 'Енергия', readTime: '8 мин', image: 'https://i.ibb.co/KzLfcJFg/2020-5.jpg' },
    { slug: 'hidroizolacia-plovdiv-expert-guide-2026', title: 'Хидроизолация Пловдив: Пълно техничество ръководство за 2026', excerpt: 'Горещото лято в Горнотракийската низина разрушава стандартните мембрани за 4-5 години. Кои материали издържат и какви грешки да избягвате.', date: '12 Април, 2026', category: 'Хидроизолация', readTime: '10 мин', image: 'https://i.ibb.co/Y4VpWJMY/Gemini-Generated-Image-v693hlv693hlv693.png' },
    { slug: 'hidroizolacia-shumen-expert-guide-2026', title: 'Хидроизолация Шумен: Технически наръчник за покриви в Североизточна България', excerpt: 'Северните ветрове и термичните шокове в Шумен изискват специфични решения. Пълен технически анализ за 2026.', date: '13 Април, 2026', category: 'Хидроизолация', readTime: '9 мин', image: 'https://i.ibb.co/HDnbktB7/remont-pokrivi-a21.jpg' }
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
                        Блог и Технически Съвети за Покриви
                    </h1>
                    <p className="text-slate-400 text-sm sm:text-lg font-medium max-w-2xl mx-auto leading-relaxed">
                        Над 30 специализирани статии за ремонта на покриви в България – от цени до детайлни технически анализи и иновации.
                    </p>
                </div>
            </div>

            <section className="py-12 sm:py-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
                        {POSTS.map((post) => (
                            <article key={post.slug} className="bg-white rounded-[2.5rem] sm:rounded-[3rem] overflow-hidden shadow-xl border border-slate-100 group flex flex-col h-full hover:shadow-2xl transition-all duration-500">
                                <Link href={`/blog/${post.slug}`} className="relative block w-full aspect-video overflow-hidden">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/10 transition-colors"></div>
                                    <span className="absolute top-4 left-4 bg-[#efc802] text-black px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                                        {post.category}
                                    </span>
                                </Link>
                                <div className="p-8 sm:p-10 flex flex-col flex-grow">
                                    <div className="flex items-center gap-4 text-slate-400 text-[10px] font-black uppercase tracking-widest mb-6">
                                        <div className="flex items-center gap-1.5">
                                            <Calendar className="w-3.5 h-3.5 text-[#efc802]" /> {post.date}
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <Clock className="w-3.5 h-3.5 text-[#efc802]" /> {post.readTime}
                                        </div>
                                    </div>
                                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-4 group-hover:text-[#efc802] transition-colors leading-tight uppercase tracking-tighter">
                                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                                    </h2>
                                    <p className="text-slate-500 text-sm sm:text-base font-medium mb-8 leading-relaxed line-clamp-3">
                                        {post.excerpt}
                                    </p>
                                    <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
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
                </div>
            </section>

            <Footer />
        </div>
    );
}
