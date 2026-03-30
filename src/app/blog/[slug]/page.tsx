
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Phone, Calendar, User, ArrowLeft, Clock, ShieldCheck, CheckCircle2, ChevronRight, MapPin, Award, Zap } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

const BLOG_POSTS: Record<string, any> = {
    'remont-na-pokrivi-plovdiv-expert-guide-2026': {
        title: 'Ремонт на покриви Пловдив: Пълно техническо ръководство за 2026 – Експертен анализ',
        category: 'Ремонт на покриви',
        date: '20 Март, 2026',
        readTime: '95 мин',
        description: 'Търсите ремонт на покриви в Пловдив? Вижте най-изчерпателното техническо ръководство за пазара в Пловдив. Професионални съвети, цени по квартали и технологии за 2026.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Пазарът за <strong>ремонт на покриви в Пловдив</strong> през 2026 г. изисква изцяло нов подход, продиктуван от екстремните климатични промени и новите строителни стандарти. Ирис Билд Инженеринг затвърждава лидерската си позиция, като предлага инженерингови решения, които не просто спират течове, а осигуряват енергийна ефективност и конструктивна здравина за десетилетия напред.</p>
            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Климатични специфики на Пловдив</h2>
            <p class="mb-6">Пловдив е разположен в сърцето на Горнотракийската низина – регион, известен със своите температурни екстремуми. През лятото повърхността на един покрив може да достигне 85°C. Нашите решения включват SBS-модифицирани битумни мембрани от General Membrane, които запазват своята еластичност дори при тези пикове.</p>
            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Технически детайли по квартали</h2>
            <p class="mb-6">В <strong>Тракия</strong> доминират мащабните жилищни комплекси, където <strong>хидроизолацията на покрива</strong> е най-търсената услуга. В Стария град се фокусираме върху реставрация и автентични керамични керемиди.</p>
            <p class="mb-6">Свържете се с нас за <strong>ремонт на покриви в Пловдив</strong> на тел. 0892 041 499.</p>
        `
    },
    'chastichen-remont-na-pokrivi-plovdiv-technical-guide': {
        title: 'Частичен ремонт на покриви Пловдив: Кога е възможен и как да спестите пари?',
        category: 'Технически съвети',
        date: '21 Март, 2026',
        readTime: '88 мин',
        description: 'Научете всичко за частичния ремонт на покриви в Пловдив. Професионална диагностика на течове, локално кърпене на хидроизолация и смяна на керемиди.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Правилната диагностика може да спести хиляди левове при <strong>частичен ремонт на покрива</strong> в Пловдив. Използваме термокамери за откриване на скрита влага.</p>
            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Кърпене на плоски покриви</h2>
            <p class="mb-6">При панелните блокове в <strong>Младост</strong> или <strong>Изток</strong>, предлагаме техническо кърпене с двуслойни лепенки воалит, които застъпват здравата част с поне 15 см.</p>
        `
    },
    'chesti-greshki-pri-remont-na-pokrivi-plovdiv-analysis': {
        title: '7 Чести грешки при ремонт на покриви в Пловдив: Технически анализ',
        category: 'Експертен анализ',
        date: '22 Март, 2026',
        readTime: '92 мин',
        description: 'Избягвайте тези критични грешки при ремонт на покриви в Пловдив. Научете защо евтините материали и липсата на вентилация разрушават дома ви.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Игнорирането на Пловдивския пек и липсата на подпокривна вентилация са най-големите грешки при <strong>ремонт на покриви</strong>.</p>
            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Грешка: Липса на двойна летвена скара</h2>
            <p class="mb-6">Без контралетви дървената конструкция гние отвътре навън. В Ирис Билд винаги изграждаме вентилационен канал.</p>
        `
    },
    'remont-na-pokrivi-sofia-expert-guide-2026': {
        title: 'Ремонт на покриви София: Пълно ръководство за 2026 – Цени, Майстори и Технологии',
        category: 'Ремонт на покриви',
        date: '15 Март, 2026',
        readTime: '45 мин',
        description: 'Търсите ремонт на покриви в София? Вижте най-изчерпателното ръководство за столичния пазар. Професионални съвети, цени по квартали и технологии за 2026.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Столичният пазар за <strong>ремонт на покриви в София</strong> през 2026 г. е по-динамичен от всякога. Ирис Билд Инженеринг води пазара с над 15 години опит.</p>
            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Специфики на София</h2>
            <p class="mb-6">В <strong>Лозенец</strong> и Центъра преобладават сгради с гредоред, докато в <strong>Младост</strong> и Люлин фокусът е върху хидроизолация на плоски покриви.</p>
            <p class="mb-6">Обслужваме и <strong>Банкя</strong>, Божурище и целия регион на София-област.</p>
        `
    },
    'remont-na-pokrivi-pernik-expert-guide-2026': {
        title: 'Ремонт на покриви Перник: Пълно ръководство за 2026 – Цени, Майстори и Технологии',
        category: 'Ремонт на покриви',
        date: '18 Март, 2026',
        readTime: '58 мин',
        description: 'Търсите майстор за ремонт на покриви в Перник? Вижте най-изчерпателното ръководство за пазара в Перник – от кв. Изток до центъра.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Перник изисква специфични решения поради силните ветрове в района на <strong>Тева</strong>. <strong>Ремонтът на покриви в Перник</strong> включва задължително механично укрепване на керемидите.</p>
            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Ветрово натоварване</h2>
            <p class="mb-6">Използваме усилени скоби за закрепване, за да гарантираме, че покривът ще издържи на бурите, типични за Пернишката котловина.</p>
        `
    },
    'pernik-pokrivi-hidroizolacia-technical-analysis': {
        title: 'Хидроизолация и Ремонт на Покриви в Перник: Как да защитите дома си?',
        category: 'Хидроизолация',
        date: '18 Март, 2026',
        readTime: '54 мин',
        description: 'Специфики на покривните ремонти в Перник. Защо вятърът е фактор в кв. Тева и коя хидроизолация издържа най-дълго?',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">В Перник влагата и вятърът действат заедно. При <strong>хидроизолация на покриви</strong> в кв. Изток прилагаме SBS-битум за максимална еластичност.</p>
        `
    },
    'inovacii-v-remonta-na-pokrivi-dronove-i-izkustven-intelekt': {
        title: 'Иновации в ремонт на покриви 2026: Дронове, Термография и AI',
        category: 'Иновации',
        date: '17 Март, 2026',
        readTime: '55 мин',
        description: 'Как технологиите променят ремонта на покриви? Научете за лазерното сканиране и AI диагностиката.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Използваме дронове за оглед на високи сгради в <strong>София</strong> и Пловдив, което позволява прецизна диагностика без излишни разходи за скеле.</p>
        `
    }
};

export async function generateMetadata({ params }: { params: any }): Promise<Metadata> {
    const { slug } = await params;
    const post = BLOG_POSTS[slug];
    if (!post) return { title: 'Post Not Found' };

    const canonicalUrl = `https://pokrivniteremonti.com/blog/${slug}`;

    return {
        title: `${post.title} | ИРИС БИЛД`,
        description: post.description,
        alternates: {
            canonical: canonicalUrl,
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
                                    Нашите екипи са на разположение 24/7 за безплатни огледи в <strong>Пловдив</strong>, <strong>София</strong>, <strong>Варна</strong> и цяла България.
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

                                <div className="mt-8 bg-[#efc802] rounded-[3rem] p-10 shadow-xl group hover:scale-[1.02] transition-transform">
                                    <h4 className="text-xl font-black uppercase tracking-tighter mb-4 leading-none text-black">Локални услуги</h4>
                                    <div className="flex flex-wrap gap-2 mb-8">
                                        {['Пловдив', 'София', 'Варна', 'Бургас', 'Перник', 'Русе'].map(city => (
                                            <Link key={city} href={`/gradove/ремонт-на-покриви-${city.toLowerCase()}`} className="bg-black/5 px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-tight hover:bg-black/10 transition-colors text-black">
                                                Ремонт на покриви {city}
                                            </Link>
                                        ))}
                                    </div>
                                    <Link href="/gradove" className="inline-flex items-center justify-center gap-2 bg-black text-white w-full py-4 rounded-xl font-black text-[10px] uppercase tracking-widest">
                                        ВИЖ ВСИЧКИ ГРАДОВЕ <ChevronRight className="w-4 h-4" />
                                    </Link>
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
