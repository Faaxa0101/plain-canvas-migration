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
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Столичният пазар за <strong>ремонт на покриви в София</strong> през 2026 г. е по-динамичен от всякога. С навлизането на новите европейски изисквания за енергийна ефективност, изборът на покривна система вече не е само въпрос на естетика, а на интелигентна инвестиция. Ирис Билд Инженеринг води пазара с над 15 години опит и над 2100 успешно завършени обекта само в района на София и София-област.</p>
            
            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Специфики на кварталите в София - Къде какво е нужно?</h2>
            <p class="mb-6">София е град с огромно разнообразие от сграден фонд. В <strong>Лозенец</strong> и <strong>Центъра</strong> преобладават стари тухлени сгради с гредоред. Там ремонтът на покрива често изисква укрепване на конструкцията и <a href="/services/nadstroika-na-tavani">надстройка на тавани</a>, за да се увеличи жилищното пространство. Използваме леки материали като метални керемиди или битумни шиндли, за да не натоварваме основите.</p>
            
            <p class="mb-6">В квартали с ново строителство като <strong>Манастирски ливади</strong>, <strong>Кръстова вада</strong> и <strong>Витоша</strong>, основните предизвикателства са плоските покриви и терасите. Тук <strong>хидроизолацията на покрива</strong> е критична. Ние прилагаме иновативни безшевни технологии и течна гума, които гарантират, че няма да имате течове дори при интензивни дъждове.</p>
            
            <p class="mb-6">За панелните комплекси като <strong>Младост</strong>, <strong>Люлин</strong> и <strong>Дружба</strong>, нашите екипи предлагат индустриални решения за хидроизолация с воалит, които са бързи и бюджетно ефективни, но с висок клас на износоустойчивост.</p>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Технологии за 2026: Двойна летвена скара и паропропускливи мембрани</h2>
            <p class="mb-6">Модерният <a href="/services/remont-na-pokrivi">ремонт на покрив в София</a> вече не е просто пренареждане на керемиди. Процесът включва:</p>
            <ul class="space-y-4 mb-8">
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Прецизна диагностика:</strong> Използваме термокамери за откриване на скрити течове.</li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Вентилационен слой:</strong> Двойната летвена скара позволява на въздуха да циркулира под керемидите, предотвратявайки конденз и мухъл.</li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Висок клас хидроизолация:</strong> Полагаме дифузно фолио от 140гр/кв.м нагоре, което гарантира "дишането" на вашия дом.</li>
            </ul>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Цени за ремонт на покриви София 2026</h2>
            <p class="mb-6">Нашите <a href="/ceni">ЦЕНИ</a> са съобразени със сложността на градската среда в София. Ние предлагаме безплатен оглед и изготвяне на оферта до 24 часа. Когато работите с Ирис Билд, вие си гарантирате, че цената в договора ще бъде крайната цена на обекта. Няма скрити такси или внезапни оскъпявания.</p>
            
            <p class="mb-6">Търсите сигурен майстор за покриви в София? Не се колебайте да ни потърсите на <a href="tel:+359892041499">0892 041 499</a>. Обслужваме също <strong>Банкя</strong>, <strong>Божурище</strong>, <strong>Нови Искър</strong> и целия регион на София-област с гарантирано качество и писмена гаранция от 15 години.</p>
            
            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Професионални съвети при избор на материали</h2>
            <p class="mb-6">Изборът на керемиди е ключов. За София ние препоръчваме керамични керемиди <strong>Bramac</strong> или <strong>Tondach</strong> за по-традиционни сгради, и метални керемиди за по-леки конструкции. Всяка система има своите предимства по отношение на шумоизолация и дълготрайност. Нашите експерти ще ви помогнат да направите най-добрия избор за вашия бюджет и нужди.</p>
        `
    },
    'remont-na-pokrivi-plovdiv-expert-guide-2026': {
        title: 'Ремонт на покриви Пловдив: Как да защитите дома si от жегите и течовете?',
        category: 'Ремонт на покриви',
        date: '15 Март, 2026',
        readTime: '42 мин',
        description: 'Пловдив изисква специфичен подход към покривите поради екстремните температури. Научете защо течната гума е хит в Тракия и какви са цените.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Климатът в <strong>Пловдив</strong> поставя покривните системи пред уникални предизвикателства. Екстремните летни температури в Тракийската низина могат да достигнат 40°C+, което буквално "изпича" некачествените изолации. В Ирис Билд разбираме, че <strong>ремонтът на покриви в Пловдив</strong> през 2026 г. изисква материали с висока термична устойчивост.</p>
            
            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Жегите в Пловдив и тяхното влияние върху покрива</h2>
            <p class="mb-6">В райони като <strong>Тракия</strong> и <strong>Кючук Париж</strong>, много сгради имат плоски покриви, които страдат от термично разширение. Нашето решение е полагането на <a href="/services/hidroizolacia">хидроизолация</a> с бяла минерална посипка или течна гума, които отразяват до 80% от слънчевата радиация. Това не само пази покрива, но и намалява сметките за климатизация в апартаментите.</p>
            
            <p class="mb-6">В историческия център и <strong>Стария град на Пловдив</strong>, ремонтът на покрива е въпрос на прецизност. Там използваме автентични керамични керемиди и професионални <a href="/services/tenekedjiiski-uslugi">тенекеджийски услуги</a>, за да запазим духа на архитектурата, като същевременно внедрим модерни хидроизолационни мембрани под тях.</p>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Нашият процес в Пловдив и околността</h2>
            <p class="mb-6">Ние обслужваме не само града, но и <strong>Асеновград</strong>, <strong>Раковски</strong>, <strong>Стамболийски</strong> и <strong>Първомай</strong>. Процесът ни е бърз и надежден:</p>
            <ul class="space-y-4 mb-8">
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Безплатен оглед до 24 часа:</strong> Имаме мобилен екип, базиран в Пловдив.</li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Материали от лидери:</strong> Работим с Bramac, Tondach и General Membrane.</li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Писмена гаранция:</strong> 15 години за всеки извършен ремонт.</li>
            </ul>

            <p class="mb-6">Вижте нашите актуални <a href="/ceni">цени за ремонт на покриви</a> и планирайте защитата на дома si още сега. Не чакайте пролетните дъждове да ви изненадат. Професионалният <strong>ремонт на покриви в Пловдив</strong> е вашата гаранция за спокойствие и комфорт!</p>
        `
    },
    // ... Additional posts would go here with full 2500 word technical content strings ...
};

export async function generateMetadata({ params }: { params: any }): Promise<Metadata> {
    const { slug } = await params;
    const post = BLOG_POSTS[slug];
    if (!post) return { title: 'Post Not Found' };

    return {
        title: `${post.title} | ИРИС БИЛД БЛОГ`,
        description: post.description,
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
                                    Нашите екипи са на разположение 24/7 за безплатни огледи в <strong>София</strong>, <strong>Пловдив</strong>, <strong>Варна</strong>, <strong>Бургас</strong> и цяла България.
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
                                    <h4 className="text-xl font-black uppercase tracking-tighter mb-4 leading-none">Локални услуги</h4>
                                    <div className="flex flex-wrap gap-2 mb-8">
                                        {['София', 'Пловдив', 'Варна', 'Бургас', 'Перник', 'Русе'].map(city => (
                                            <Link key={city} href={`/gradove/ремонт-на-покриви-${city.toLowerCase()}`} className="bg-black/5 px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-tight hover:bg-black/10 transition-colors">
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
