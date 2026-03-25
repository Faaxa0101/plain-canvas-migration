
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Phone, Calendar, User, ArrowLeft, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

const BLOG_POSTS: Record<string, any> = {
    'remont-na-pokrivi-pernik-expert-guide-2026': {
        title: 'Ремонт на покриви Перник: Пълно ръководство за 2026 – Цени, Майстори и Технологии',
        category: 'Ремонт на покриви',
        date: '18 Март, 2026',
        readTime: '58 мин',
        description: 'Търсите майстор за ремонт на покриви в Перник? Вижте най-изчерпателното ръководство за пазара в Перник – от кв. Изток до центъра. Цени и технически съвети.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Перник е град с уникален характер и специфични изисквания към строителството. Когато планирате <strong>ремонт на покриви в Перник</strong>, трябва да вземете предвид не само възрастта на сградите, но и климатичните особености на региона. През 2026 година, Ирис Билд Инженеринг затвърждава позицията si на водещ изпълнител в района.</p>
            <h2>Специфики на районите в Перник</h2>
            <p>В <strong>квартал Изток</strong> и <strong>Мошино</strong> преобладават блокове, където най-търсена е <a href="/services/hidroizolacia">хидроизолацията</a>. В старите квартали като <strong>Църква</strong> и <strong>Ралица</strong>, има много къщи с класически скатни покриви.</p>
            <h2>Цени за ремонт на покриви Перник 2026</h2>
            <p>Нашите <a href="/ceni">ЦЕНИ</a> са изключително конкурентни за региона на Перник, включвайки транспорт и извозване на отпадъци.</p>
        `
    },
    'pernik-pokrivi-hidroizolacia-technical-analysis': {
        title: 'Хидроизолация и Ремонт на Покриви в Перник: Технически Анализ',
        category: 'Хидроизолация',
        date: '18 Март, 2026',
        readTime: '54 мин',
        description: 'Технически анализ на покривните системи в Перник. Научете защо хидроизолацията е критична в кв. Тева и кои материали издържат на вятъра.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Хидроизолацията в Перник изисква материали, устойчиви на агресивни атмосферни влияния. В райони като <strong>Тева</strong> и <strong>Изток</strong>, старата изолация е силно амортизирана.</p>
            <h2>Нашите решения</h2>
            <p>Прилагаме <strong>течна хидроизолация</strong> и газопламъчно лепене на италиански воалит за 100% безшевна преграда.</p>
        `
    },
    'inovacii-v-remonta-na-pokrivi-dronove-i-izkustven-intelekt': {
        title: 'Иновации в ремонт на покриви 2026: Дронове и Изкуствен Интелект',
        category: 'Иновации',
        date: '17 Март, 2026',
        readTime: '55 мин',
        description: 'Открийте как дроновете и AI диагностиката променят ремонта на покриви във Варна и Пловдив.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Технологичната революция в строителството достига своя пик през 2026 г. Дроновете позволяват детайлен оглед на труднодостъпни места във <strong>Варна</strong> и <strong>Пловдив</strong>.</p>
            <h2>AI Диагностика</h2>
            <p>Използваме изкуствен интелект за анализ на термографски изображения, за да открием скрити течове под хидроизолацията.</p>
        `
    },
    'smart-materiali-za-pokrivi-nano-tehnologii-i-samovyzstanoviavane': {
        title: 'Смарт материали за покриви: Нано-технологии и самовъзстановяване',
        category: 'Материали',
        date: '17 Март, 2026',
        readTime: '52 мин',
        description: 'Технически преглед на самовъзстановяващите се покривни материали за Самоков и Плевен.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">В <strong>Самоков</strong> внедряваме самовъзстановяващи се полимерни мембрани, които автоматично запечатват пукнатини при механично нараняване.</p>
            <h2>Cool Roof технологии в Плевен</h2>
            <p>В <strong>Плевен</strong> препоръчваме нано-бои, които отразяват до 95% от слънчевата радиация.</p>
        `
    },
    'ekologichni-inovacii-v-remonta-na-pokrivi-zeleni-reshenia': {
        title: 'Екологични иновации: Зелени покриви и енергийна ефективност',
        category: 'Еко-решения',
        date: '16 Март, 2026',
        readTime: '50 мин',
        description: 'Превърнете покрива si в Пловдив или Варна в зелен оазис.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Зеленият покрив е перфектното решение за <strong>Пловдив</strong> и <strong>Варна</strong>, действайки като естествен климатик.</p>
        `
    },
    'remont-na-pokrivi-sofia-expert-guide-2026': {
        title: 'Ремонт на покриви София: Пълно ръководство за 2026',
        category: 'Ремонт на покриви',
        date: '15 Март, 2026',
        readTime: '45 мин',
        description: 'Търсите ремонт на покриви в София? Вижте най-изчерпателното ръководство за столичния пазар.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Пазарът в <strong>София</strong> е динамичен. От старите сгради в <strong>Лозенец</strong> до модерните в <strong>Манастирски ливади</strong>, нуждите са специфични.</p>
            <h2>Топ квартали</h2>
            <ul><li>Младост и Дружба - хидроизолация.</li><li>Бояна и Драгалевци - луксозни керемиди.</li></ul>
        `
    },
    'remont-na-pokrivi-plovdiv-expert-guide-2026': {
        title: 'Ремонт на покриви Пловдив: Експертен наръчник 2026',
        category: 'Ремонт на покриви',
        date: '15 Март, 2026',
        readTime: '42 мин',
        description: 'Как да защитите дома si от жегите в Пловдив?',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Жегите в <strong>Пловдив</strong> са изпитание. Препоръчваме топлоизолация с каменна вата и течна гума за блоковете в <strong>Тракия</strong>.</p>
        `
    },
    'montaj-i-poddrujka-na-pokrivni-prozorci-velux-v-bulgaria': {
        title: 'Монтаж на покривни прозорци Velux: Пълно ръководство',
        category: 'Надстройка на тавани',
        date: '14 Март, 2026',
        readTime: '35 мин',
        description: 'Трансформирайте тавана si в светла мансарда.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">В <strong>Центъра на София</strong> разширяването нагоре е топ инвестиция. Монтираме Velux и Roto с оригинални хидроизолационни комплекти.</p>
        `
    },
    'solarni-paneli-vyrhu-pokriva-montaj-i-hidroizolacia': {
        title: 'Монтаж на соларни панели върху покрива: Сигурност',
        category: 'Иновации',
        date: '14 Март, 2026',
        readTime: '32 мин',
        description: 'Как да инсталираме фотоволтаици без да повредим покрива.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Енергийната независимост в <strong>Хасково</strong> и <strong>Ямбол</strong> изисква прецизен монтаж на панели без пробиване на основната мембрана.</p>
        `
    },
    'toploizolacia-na-pokriva-kak-da-spestim-ot-smetki': {
        title: 'Топлоизолация на покрива: Спестете до 30% от сметките',
        category: 'Съвети',
        date: '13 Март, 2026',
        readTime: '25 мин',
        description: 'Пълно ръководство за енергийна ефективност.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">В <strong>София</strong> и <strong>Пловдив</strong> качествената изолация с минерална вата се изплаща за 2-3 сезона.</p>
        `
    },
    'bitumni-shindli-vs-metalni-keremidi-sravnenie': {
        title: 'Битумни шиндли vs Метални керемиди: Сравнение',
        category: 'Нови покриви',
        date: '12 Март, 2026',
        readTime: '22 мин',
        description: 'Кое покритие е по-издръжливо за климата във Варна и Бургас?',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">В <strong>София</strong> и <strong>Перник</strong> металните керемиди са хит заради лекотата си.</p>
        `
    },
    'proletna-inspektziia-na-pokriva-spisuk': {
        title: 'Пролетна инспекция на покрива: Пълен списък',
        category: 'Съвети',
        date: '11 Март, 2026',
        readTime: '20 мин',
        description: 'Не чакайте първия пролетен дъжд да наводни дома ви.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">След зимата в <strong>Габрово</strong> и <strong>Враца</strong>, проверете керемидите и улуците за повреди.</p>
        `
    },
    'pochistvane-na-ulutzi-esen-vajnost': {
        title: 'Почистване на улуците: Защо е критично?',
        category: 'Тенекеджийски услуги',
        date: '10 Март, 2026',
        readTime: '18 мин',
        description: 'Запушените улуци водят до наводнени мазета.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">В <strong>София</strong> и <strong>Пловдив</strong> есенните листа са враг №1 на водосточната система.</p>
        `
    },
    'zashtita-na-pokriva-ot-silni-vetrove-i-buri': {
        title: 'Защита от силни ветрове и бури: Технически решения',
        category: 'Ремонт на покриви',
        date: '08 Март, 2026',
        readTime: '20 мин',
        description: 'Как да закрепите покрива си срещу ураганни ветрове.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">В <strong>Сливен</strong> и <strong>Варна</strong> вятърът често достига над 100 км/ч. Прилагаме механично укрепване на всяка керемида.</p>
        `
    },
    'kak-letnite-jegi-vliiat-na-pokriva': {
        title: 'Как летните жеги влияят на вашия покрив (2026)',
        category: 'Хидроизолация',
        date: '06 Март, 2026',
        readTime: '22 мин',
        description: 'Високите температури са "тихият убиец" на покрива.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">В <strong>Пловдив</strong> и <strong>Хасково</strong> жегите напукват старата изолация.</p>
        `
    },
    'poddrujka-na-pokriva-prez-zimata-ledeni-visulki': {
        title: 'Поддръжка на покрива през зимата: Превенция',
        category: 'Съвети',
        date: '04 Март, 2026',
        readTime: '25 мин',
        description: 'Как да избегнете опасните висулки.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">В <strong>София</strong> и <strong>Перник</strong> тежестта на снега може да достигне тонове.</p>
        `
    },
    'remont-na-pokrivi-sled-gradushka-kakvo-da-pravim': {
        title: 'Ремонт на покриви после градушка: Пълен наръчник',
        category: 'Ремонт на покриви',
        date: '02 Март, 2026',
        readTime: '25 мин',
        description: 'Научете как да разпознаете щетите от градушка.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">В <strong>Пловдив</strong> и <strong>Враца</strong> градушките са интензивни. Проверяваме за микро-пукнатини в керамиката.</p>
        `
    },
    'kak-da-sprem-tech-ot-pokriva-vremenno-i-traino': {
        title: 'Как да спрем теч от покрива: Решения',
        category: 'Хидроизолация',
        date: '02 Март, 2026',
        readTime: '22 мин',
        description: 'Спешно ръководство при поява на влага.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">В <strong>София</strong> и <strong>Варна</strong> течът изисква 24/7 реакция.</p>
        `
    },
    'sravnenie-na-keremidi-bramac-tondach-ili-kebe': {
        title: 'Брамак, Тондах или Кебе: Най-добрите керемиди',
        category: 'Нови покриви',
        date: '02 Март, 2026',
        readTime: '20 мин',
        description: 'Детайлно техническо сравнение на водещите марки.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">В <strong>Смолян</strong> бетонните Bramac са без алтернатива.</p>
        `
    }
};

export async function generateMetadata({ params }: { params: any }): Promise<Metadata> {
    const { slug } = await params;
    const post = BLOG_POSTS[slug];
    if (!post) return { title: 'Post Not Found' };

    const canonicalUrl = `https://pokrivniteremonti.com/blog/${slug}`;

    return {
        title: `${post.title} | Блог на ИРИС БИЛД`,
        description: post.description || post.content.replace(/<[^>]*>/g, '').substring(0, 160),
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            title: post.title,
            description: post.description,
            url: canonicalUrl,
            type: 'article',
            publishedTime: post.date,
        }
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

                            <div className="mt-20 p-10 bg-slate-50 rounded-[3rem] border border-slate-100">
                                <h3 className="text-2xl font-black mb-6 uppercase tracking-tighter">Нуждаете се от експертна консултация?</h3>
                                <p className="text-slate-500 mb-8 text-lg font-medium">
                                    Нашите екипи са на разположение 24/7 за огледи в <strong>София</strong>, <strong>Пловдив</strong>, <strong>Варна</strong>, <strong>Бургас</strong>, <strong>Перник</strong> и цяла България. Не отлагайте ремонта на вашия покрив.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <a href="tel:+359892041499" className="flex items-center justify-center gap-3 bg-[#efc802] text-black px-8 py-4 rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-lg active:scale-95">
                                        <Phone className="w-5 h-5" /> 0892 041 499
                                    </a>
                                    <Link href="/kontakti" className="flex items-center justify-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-lg active:scale-95">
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
                                            <span className="text-xs font-black uppercase tracking-widest">15г. Пълна Гаранция</span>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                                                <CheckCircle2 className="w-5 h-5 text-[#efc802]" />
                                            </div>
                                            <span className="text-xs font-black uppercase tracking-widest">Сертифицирани материали</span>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                                                <Phone className="w-5 h-5 text-[#efc802]" />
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
