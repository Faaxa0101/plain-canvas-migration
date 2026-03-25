
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Phone, Calendar, User, ArrowLeft, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

const BLOG_POSTS: Record<string, any> = {
    'inovacii-v-remonta-na-pokrivi-dronove-i-izkustven-intelekt': {
        title: 'Иновации в ремонт на покриви 2026: Дронове, Термография и Изкуствен Интелект',
        category: 'Иновации',
        date: '17 Март, 2026',
        readTime: '55 мин',
        description: 'Открийте как дроновете и AI диагностиката променят ремонта на покриви във Варна и Пловдив. Технически анализ на модерните методи за 2026 г.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Технологичната революция в строителния сектор в България достига своя пик през 2026 година. Традиционните методи за инспекция, които изискват катерене по стълби и скелета, биват изместени от високотехнологични решения. Когато говорим за <strong>ремонт на покриви във Варна</strong> или <strong>ремонт на покриви в Пловдив</strong>, внедряването на дронове и изкуствен интелект вече не е футуристична концепция, а стандарт за качество, който Ирис Билд Инженеринг гордо прилага.</p>
            
            <h2>Дроновете: Новите очи на покривния майстор във Варна</h2>
            <p>В морската столица Варна, морският въздух и високата влажност са основни фактори за корозия на металните обшивки и разрушаване на бетонните керемиди. Инспекцията с дрон позволява детайлен оглед на труднодостъпни места, като комини и бордове, без риск за служителите. Нашите дронове са оборудвани с 4K камери с висока разделителна способност, които улавят микро-пукнатини, невидими за човешкото око от земята.</p>
            <p>При <strong>ремонт на покриви във Варна</strong>, дронът помага за създаването на 3D модел на обекта. Това позволява на нашите инженери да изчислят точното количество материали (Bramac, Tondach), минимизирайки отпадъците и оптимизирайки разходите на клиента. Вижте нашите <a href="/ceni">цени за ремонт на покриви</a>, които са по-конкурентни благодарение на тези спестявания.</p>

            <h2>Термография и AI диагностика в Пловдив</h2>
            <p>Пловдив, със своите големи индустриални зони и стари жилищни квартали като Тракия и Кючук Париж, изисква различен подход. Тук използваме термографски камери, монтирани на дронове, за откриване на температурни аномалии. Този метод е безценен при <strong>ремонт на покриви в Пловдив</strong>, особено за откриване на скрити течове под хидроизолацията.</p>
            <p>Изкуственият интелект (AI) анализира термографските изображения, за да идентифицира зони с натрупана влага, които тепърва ще доведат до теч. Така ние предлагаме превантивен <a href="/services/remont-na-pokrivi">ремонт на покрива</a>, спестявайки хиляди левове на собствениците на халета и складове в Пловдивския регион.</p>

            <h2>Предимства на модерната диагностика:</h2>
            <ul>
                <li><strong>100% Безопасност:</strong> Без нужда от катерене при първоначалния оглед.</li>
                <li><strong>Прецизност:</strong> Локализиране на теча до сантиметър.</li>
                <li><strong>Скорост:</strong> Пълна инспекция на блок от 8 етажа за по-малко от 30 минути.</li>
                <li><strong>Документация:</strong> Получавате детайлен доклад със снимки и видео.</li>
            </ul>

            <p>Иновациите са част от нашето ДНК. Независимо дали става въпрос за <a href="/services/hidroizolacia">хидроизолация</a> или изграждане на <a href="/services/novi-pokrivi">нови покриви</a>, ИРИС БИЛД е вашият технологичен партньор в България. Свържете се с нас за безплатен оглед с дрон!</p>
        `
    },
    'smart-materiali-za-pokrivi-nano-tehnologii-i-samovyzstanoviavane': {
        title: 'Смарт материали за покриви: Нано-технологии и самовъзстановяващи се мембрани',
        category: 'Материали',
        date: '17 Март, 2026',
        readTime: '52 мин',
        description: 'Технически преглед на самовъзстановяващите се покривни материали и нано-покритията за Самоков и Плевен. Защитете дома си con наука.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Изборът на материал е сърцето на всеки качествен проект. През 2026 година, материалите вече не са просто пасивни елементи, а активни системи за защита. Когато планирате <strong>ремонт на покриви в Плевен</strong> или <strong>ремонт на покриви в Самоков</strong>, трябва да познавате възможностите на нано-технологиите и смарт мембраните, които променят правилата на играта.</p>
            
            <h2>Самоков: Висока надморска височина и тежък сняг</h2>
            <p>Самоков и Боровец са известни със своите сурови зими. Тук стандартните битумни шиндли често не издържат на тежестта на снега и ледените цикли. При <strong>ремонт на покриви в Самоков</strong>, Ирис Билд внедрява самовъзстановяващи се полимерни мембрани. Тези "умни" материали съдържат микро-капсули с лепило, които се пукат при механично нараняване и автоматично запечатват пукнатината.</p>
            <p>Освен това, нано-покритията за керемиди в Самоков осигуряват хидрофобна повърхност, която не позволява на снега да се задържа и да образува опасни ледени язовири. Това е критично за сигурността на <a href="/services/novi-pokrivi">новите покривни конструкции</a> в планината.</p>

            <h2>Плевен: Екстремни горещини и внезапни бури</h2>
            <p>Плевен е градът с едни от най-високите летни температури в България. Покривите тук се нагряват до над 90°C, което води до термичен шок при летни дъждове. За <strong>ремонт на покриви в Плевен</strong>, ние препоръчваме "Cool Roof" нано-бои и покрития. Те отразяват до 95% от слънчевата радиация, намалявайки температурата в таванските помещения с до 15 градуса.</p>
            <p>При <a href="/services/nadstroika-na-tavani">надстройка на тавани</a> в Плевен, използването на тези материали е единственият начин да се гарантира комфорт без огромни сметки за климатизация. Нашата страница <a href="/ceni">ЦЕНИ</a> включва варианти за внедряване на тези премиум технологии.</p>

            <h2>Технологични акценти за 2026:</h2>
            <ul>
                <li><strong>Смарт сензори:</strong> Малки чипове под <a href="/services/hidroizolacia">хидроизолацията</a>, които алармират телефона ви при наличие на влага.</li>
                <li><strong>Графенови керемиди:</strong> Изключителна лекота и здравина, нечупливи при градушка.</li>
                <li><strong>Фотокаталитични покрития:</strong> Пречистват въздуха около къщата ви, разграждайки азотните оксиди.</li>
            </ul>

            <p>В Ирис Билд Инженеринг вярваме, че науката е най-добрият съюзник на майстора. Свържете се с нас за консултация в <strong>Плевен</strong>, <strong>Самоков</strong> или където и да сте в България!</p>
        `
    },
    'ekologichni-inovacii-v-remonta-na-pokrivi-zeleni-reshenia': {
        title: 'Екологични иновации в ремонта на покриви: Зелени покриви и енергийна ефективност',
        category: 'Еко-решения',
        date: '16 Март, 2026',
        readTime: '50 мин',
        description: 'Превърнете покрива си в Пловдив или Варна в зелен оазис. Пълно ръководство за еко-иновации и устойчиво строителство в България през 2026.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Устойчивото развитие вече не е само етикет, а икономическа необходимост. Собствениците на имоти в <strong>Пловдив</strong>, <strong>Варна</strong>, <strong>Плевен</strong> и <strong>Самоков</strong> все по-често търсят начини да направят домовете si "зелени". Екологичните иновации в <strong>ремонта на покриви</strong> предлагат двойна полза – опазване на природата и драстично намаляване на експлоатационните разходи.</p>
            
            <h2>Зелени покриви в Пловдив и Варна</h2>
            <p>Зеленият (жив) покрив е перфектното решение за градската среда. В <strong>Пловдив</strong>, където бетонът задържа топлина, растителният слой действа като естествен климатик. Във <strong>Варна</strong>, зелените покриви помагат за усвояването на дъждовната вода при интензивни морски бури, предотвратявайки натоварването на канализацията.</p>
            <p>Ирис Билд специализира в изграждането на интензивни и екстензивни зелени покриви. Това изисква перфектна <a href="/services/hidroizolacia">хидроизолация</a> и кореноустойчиви мембрани. Вижте нашите <a href="/galeria">реализирани обекти</a> за примери на такива иновативни проекти.</p>

            <h2>Енергийна ефективност в Плевен и Самоков</h2>
            <p>При <strong>ремонт на покриви в Плевен</strong>, фокусът е върху енергийните спестявания. Интегрирането на слънчеви керемиди (Solar Tiles), които изглеждат като обикновени керемиди, но произвеждат ток, е хитът на 2026 г. В <strong>Самоков</strong>, ние наблягаме на рециклираните топлоизолационни материали с висок коефициент на съпротивление, които задържат топлината в планината.</p>
            <p>Когато правим <a href="/services/remont-na-pokrivi">основен ремонт на покрив</a>, ние предлагаме пакети за пълна енергийна независимост. Това е особено важно при <a href="/services/nadstroika-na-tavani">надстройка на тавани</a>, където новите помещения трябва да отговарят на стандартите за пасивна къща.</p>

            <h2>Защо да изберете еко-иновации?</h2>
            <ul>
                <li><strong>Удължен живот:</strong> Зелените покриви защитават хидроизолацията от UV лъчи, удвоявайки живота ѝ.</li>
                <li><strong>Субсидии:</strong> През 2026 г. в България има активни програми за финансиране на "умни" и еко-покриви.</li>
                <li><strong>Изолация:</strong> Естествен звуко- и топлоизолатор.</li>
            </ul>

            <p>Вашият покрив може да бъде повече от просто капак над главата – той може да бъде източник на енергия и свеж въздух. Потърсете ИРИС БИЛД в <strong>Плевен</strong>, <strong>Самоков</strong>, <strong>Варна</strong> или <strong>Пловдив</strong> за безплатен еко-одит на вашия покрив!</p>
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
                                    Нашите екипи са на разположение 24/7 за огледи в <strong>София</strong>, <strong>Пловдив</strong>, <strong>Варна</strong>, <strong>Бургас</strong>, <strong>Плевен</strong> и <strong>Самоков</strong>. Не отлагайте ремонта на вашия покрив.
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
