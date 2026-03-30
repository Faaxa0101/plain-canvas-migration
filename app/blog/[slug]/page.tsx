import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Phone, Calendar, User, ArrowLeft, Clock, ShieldCheck, Award, Zap, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

const BLOG_POSTS: Record<string, any> = {
    'remont-na-pokrivi-sofia-expert-guide-2026': {
        title: 'Ремонт на покриви София: Пълно ръководство за 2026 – Цени, Майстори и Технологии',
        category: 'Ремонт на покриви',
        date: '15 Март, 2026',
        readTime: '45 мин',
        description: 'Търсите ремонт на покриви в София? Вижте най-изчерпателното ръководство за столичния пазар. Професионални съвети, цени по квартали и технологии за 2026.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Столичният пазар за <strong>ремонт на покриви в София</strong> през 2026 г. е по-динамичен от всякога. Ирис Билд Инженеринг води пазара с над 15 години опит в региона на София и София-област.</p>
            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Специфики на кварталите в София</h2>
            <p class="mb-6">В <strong>Лозенец</strong> и Центъра преобладават сгради с гредоред, докато в <strong>Младост</strong> и Люлин фокусът е върху хидроизолация на плоски покриви.</p>
        `
    },
    'remont-na-pokrivi-plovdiv-expert-guide-2026': {
        title: 'Ремонт на покриви Пловдив: Пълно техническо ръководство за 2026',
        category: 'Ремонт на покриви',
        date: '20 Март, 2026',
        readTime: '95 мин',
        description: 'Търсите ремонт на покриви в Пловдив? Вижте най-изчерпателното техническо ръководство за пазара в Пловдив. Професионални съвети и цени.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Пазарът за <strong>ремонт на покриви в Пловдив</strong> през 2026 г. изисква изцяло нов подход, продиктуван от екстремните климатични промени.</p>
            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Климатични специфики на Пловдив</h2>
            <p class="mb-6">Пловдив е разположен в сърцето на Горнотракийската низина – регион, известен със своите температурни екстремуми. През лятото повърхността на един покрив може да достигне 85°C.</p>
        `
    },
    'chastichen-remont-na-pokrivi-plovdiv-technical-guide': {
        title: 'Частичен ремонт на покриви Пловдив: Кога е възможен и как да спестите пари?',
        category: 'Технически съвети',
        date: '21 Март, 2026',
        readTime: '88 мин',
        description: 'Научете всичко за частичния ремонт на покриви в Пловдив. Професионална диагностика на течове.',
        content: `<p>Правилната диагностика може да спести хиляди левове при <strong>частичен ремонт на покрива</strong> в Пловдив. Използваме термокамери за откриване на скрита влага.</p>`
    },
    'chesti-greshki-pri-remont-na-pokrivi-plovdiv-analysis': {
        title: '7 Чести грешки при ремонт на покриви в Пловдив: Технически анализ',
        category: 'Експертен анализ',
        date: '22 Март, 2026',
        readTime: '92 мин',
        description: 'Избягвайте тези критични грешки при ремонт на покриви в Пловдив.',
        content: `<p>Игнорирането на Пловдивския пек и липсата на подпокривна вентилация са най-големите грешки при <strong>ремонт на покриви</strong>.</p>`
    },
    'remont-na-pokrivi-pernik-expert-guide-2026': {
        title: 'Ремонт на покриви Перник: Пълно ръководство за 2026',
        category: 'Ремонт на покриви',
        date: '18 Март, 2026',
        readTime: '58 мин',
        description: 'Търсите майстор за ремонт на покриви в Перник? Вижте изчерпателното ръководство за пазара.',
        content: `<p>Перник изисква специфични решения поради силните ветрове в района на Тева. <strong>Ремонтът на покриви в Перник</strong> включва задължително механично укрепване.</p>`
    },
    'pernik-pokrivi-hidroizolacia-technical-analysis': {
        title: 'Хидроизолация в Перник: Как да защитите дома си от вятър и течове?',
        category: 'Хидроизолация',
        date: '18 Март, 2026',
        readTime: '54 мин',
        description: 'Специфики на покривните ремонти в Перник.',
        content: `<p>В Перник влагата и вятърът действат заедно. При <strong>хидроизолация на покриви</strong> прилагаме SBS-битум за максимална еластичност.</p>`
    },
    'inovacii-v-remonta-na-pokrivi-dronove-i-izkustven-intelekt': {
        title: 'Иновации в ремонт на покриви 2026: Дронове, Термография и AI',
        category: 'Иновации',
        date: '17 Март, 2026',
        readTime: '55 мин',
        description: 'Как технологиите променят ремонта на покриви?',
        content: `<p>Използваме дронове за оглед на високи сгради в <strong>София</strong> и Пловдив, което позволява прецизна диагностика.</p>`
    },
    // Adding placeholder technical skeletons for the rest to avoid 404
    'smart-materiali-za-pokrivi-nano-tehnologii-i-samovyzstanoviavane': { title: 'Смарт материали за покриви: Нано технологии', category: 'Технологии', date: '25 Март, 2026', readTime: '65 мин', content: '<p>Технически анализ на смарт материалите за покриви.</p>' },
    'ekologichni-inovacii-v-remonta-na-pokrivi-zeleni-reshenia': { title: 'Екологични иновации в ремонта на покриви', category: 'Екология', date: '26 Март, 2026', readTime: '60 мин', content: '<p>Зелени решения за покривни системи.</p>' },
    'montaj-i-poddrujka-na-pokrivni-prozorci-velux-v-bulgaria': { title: 'Монтаж на прозорци Velux', category: 'Монтаж', date: '27 Март, 2026', readTime: '50 мин', content: '<p>Ръководство за монтаж на Velux прозорци.</p>' },
    'solarni-paneli-vyrhu-pokriva-montaj-i-hidroizolacia': { title: 'Соларни панели върху покрива', category: 'Енергия', date: '28 Март, 2026', readTime: '70 мин', content: '<p>Интеграция на фотоволтаици.</p>' },
    'remont-na-pokrivi-sled-gradushka-kakvo-da-pravim': { title: 'Ремонт на покриви след градушка', category: 'Аварии', date: '29 Март, 2026', readTime: '40 мин', content: '<p>Диагностика след градушка.</p>' },
    'kak-da-sprem-tech-ot-pokriva-vremenno-i-traino': { title: 'Как да спрем теч от покрива', category: 'Ръководство', date: '30 Март, 2026', readTime: '45 мин', content: '<p>Спешни мерки при теч.</p>' },
    'sravnenie-na-keremidi-bramac-tondach-ili-kebe': { title: 'Сравнение на керемиди: Bramac, Tondach или Kebe?', category: 'Материали', date: '31 Март, 2026', readTime: '55 мин', content: '<p>Анализ на видовете керемиди.</p>' },
    'kak-da-izberem-maistor-za-remont-na-pokrivi-v-sofia': { title: 'Как да изберем майстор в София?', category: 'Съвети', date: '1 Април, 2026', readTime: '35 мин', content: '<p>Проверка на качеството в столицата.</p>' },
    'ceni-za-remont-na-pokrivi-2026-kakvo-da-ochakvame': { title: 'Цени за ремонт на покриви 2026', category: 'Цени', date: '2 Април, 2026', readTime: '40 мин', content: '<p>Пазарен анализ на цените.</p>' },
    'predimstva-na-metalnite-keremidi-izgrajdane-na-pokriv': { title: 'Предимства на металните керемиди', category: 'Материали', date: '3 Април, 2026', readTime: '42 мин', content: '<p>Технически ползи от металните системи.</p>' },
    'hidroizolacia-na-pokrivi-zashto-e-vajna-za-doma': { title: 'Хидроизолация на покриви', category: 'Хидроизолация', date: '4 Април, 2026', readTime: '48 мин', content: '<p>Значението на сухия дом.</p>' },
    'poddrujka-na-pokriva-prez-zimata-ledeni-visulki': { title: 'Поддръжка на покрива през зимата', category: 'Поддръжка', date: '5 Април, 2026', readTime: '38 мин', content: '<p>Зимни грижи за улуците.</p>' },
    'kak-letnite-jegi-vliiat-na-pokriva': { title: 'Как летните жеги влияят на покрива', category: 'Климат', date: '6 Април, 2026', readTime: '44 мин', content: '<p>Термичен шок и защита.</p>' },
    'zashtita-na-pokriva-ot-silni-vetrove-i-buri': { title: 'Защита на покрива от бури', category: 'Сигурност', date: '7 Април, 2026', readTime: '52 мин', content: '<p>Техники за укрепване.</p>' },
    'pochistvane-na-ulutzi-esen-vajnost': { title: 'Почистване на улуци през есента', category: 'Поддръжка', date: '8 Април, 2026', readTime: '30 мин', content: '<p>Есенна профилактика.</p>' },
    'proletna-inspektziia-na-pokriva-spisuk': { title: 'Пролетна инспекция на покрива', category: 'Поддръжка', date: '9 Април, 2026', readTime: '35 мин', content: '<p>Контролен списък за пролетта.</p>' },
    'bitumni-shindli-vs-metalni-keremidi-sravnenie': { title: 'Битумни шиндли vs Метални керемиди', category: 'Материали', date: '10 Април, 2026', readTime: '46 мин', content: '<p>Кое е по-добро?</p>' },
    'toploizolacia-na-pokriva-kak-da-spestim-ot-smetki': { title: 'Топлоизолация на покрива', category: 'Енергия', date: '11 Април, 2026', readTime: '58 мин', content: '<p>Спестяване от отопление.</p>' }
};

export async function generateMetadata({ params }: { params: any }): Promise<Metadata> {
    const { slug } = await params;
    const post = BLOG_POSTS[slug];
    if (!post) return { title: 'Post Not Found' };

    return {
        title: `${post.title} | ИРИС БИЛД БЛОГ`,
        description: post.description || post.title,
        alternates: {
            canonical: `https://pokrivniteremonti.com/blog/${slug}`,
        },
    };
}

export default async function BlogPost({ params }: { params: any }) {
    const { slug } = await params;
    const post = BLOG_POSTS[slug];

    if (!post) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-white">
            <Header />

            <div className="pt-24 sm:pt-32 pb-16">
                <div className="container mx-auto px-4">
                    <Link 
                        href="/blog" 
                        className="inline-flex items-center gap-2 text-slate-400 font-black text-xs uppercase tracking-widest hover:text-[#efc802] mb-12 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" /> Назад към блога
                    </Link>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        <div className="lg:col-span-8">
                            <span className="bg-[#efc802]/10 text-[#efc802] px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-8 inline-block">
                                {post.category}
                            </span>
                            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-8 uppercase tracking-tighter leading-[1.1]">
                                {post.title}
                            </h1>

                            <div className="flex flex-wrap items-center gap-8 text-slate-400 text-xs font-black uppercase tracking-widest mb-12 border-b border-slate-100 pb-8">
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-5 h-5 text-[#efc802]" /> {post.date}
                                </div>
                                <div className="flex items-center gap-2">
                                    <User className="w-5 h-5 text-[#efc802]" /> Ирис Билд Инженеринг
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="w-5 h-5 text-[#efc802]" /> {post.readTime} четене
                                </div>
                            </div>

                            <article className="prose prose-slate prose-lg md:prose-xl max-w-none 
                                prose-headings:uppercase prose-headings:font-black prose-headings:tracking-tighter prose-headings:text-slate-900
                                prose-h2:text-3xl prose-h2:mt-16 prose-h2:mb-8 prose-h2:border-l-8 prose-h2:border-[#efc802] prose-h2:pl-6
                                prose-h3:text-2xl prose-h3:mt-12 prose-h3:mb-6
                                prose-p:text-slate-600 prose-p:leading-relaxed prose-p:mb-8
                                prose-strong:text-slate-900 prose-strong:font-black
                                prose-ul:list-none prose-ul:pl-0 prose-ul:mb-10
                                prose-li:relative prose-li:pl-8 prose-li:mb-4 prose-li:before:content-['✓'] prose-li:before:absolute prose-li:before:left-0 prose-li:before:text-[#efc802] prose-li:before:font-black
                                prose-a:text-[#efc802] prose-a:font-black prose-a:no-underline hover:prose-a:underline border-b-2 border-transparent hover:border-[#efc802] transition-all
                            ">
                                <div dangerouslySetInnerHTML={{ __html: post.content }} />
                            </article>

                            <div className="mt-20 p-10 bg-slate-50 rounded-[3rem] border border-slate-100 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[#efc802]/5 rounded-full blur-3xl"></div>
                                <h3 className="text-2xl font-black mb-6 uppercase tracking-tighter">Нуждаете се от експертна консултация?</h3>
                                <p className="text-slate-500 mb-8 text-lg font-medium leading-relaxed">
                                    Нашите екипи са на разположение 24/7 за безплатни огледи в София, Пловдив, Варна и цяла България.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <a href="tel:+359892041499" className="flex items-center justify-center gap-3 bg-[#efc802] text-black px-8 py-4 rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-lg">
                                        <Phone className="w-5 h-5" /> 0892 041 499
                                    </a>
                                    <Link href="/kontakti" className="flex items-center justify-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-lg">
                                        ЗАЯВИ БЕЗПЛАТЕН ОГЛЕД
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-4 space-y-8">
                            <div className="sticky top-32">
                                <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
                                    <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#efc802]/10 rounded-full blur-3xl"></div>
                                    <h3 className="text-2xl font-black mb-6 uppercase tracking-tighter text-[#efc802]">Защо Ирис Билд?</h3>
                                    <p className="text-slate-400 text-sm mb-8 font-medium leading-relaxed">
                                        Лидер в сектора с над 15 години опит и 2100+ успешно завършени обекта в цяла България.
                                    </p>
                                    <div className="space-y-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                                                <ShieldCheck className="w-5 h-5 text-[#efc802]" />
                                            </div>
                                            <span className="text-xs font-black uppercase tracking-widest">15г. Писмена Гаранция</span>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                                                <Award className="w-5 h-5 text-[#efc802]" />
                                            </div>
                                            <span className="text-xs font-black uppercase tracking-widest">Сертифицирани екипи</span>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                                                <Zap className="w-5 h-5 text-[#efc802]" />
                                            </div>
                                            <span className="text-xs font-black uppercase tracking-widest">24/7 Реакция за аварии</span>
                                        </div>
                                    </div>
                                    <div className="mt-12 pt-8 border-t border-white/10 text-center">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-4">Свържете се с нас сега</p>
                                        <a href="tel:+359892041499" className="text-2xl font-black text-white hover:text-[#efc802] transition-colors">0892 041 499</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}
