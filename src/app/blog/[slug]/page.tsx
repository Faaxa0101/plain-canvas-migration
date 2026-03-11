import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Phone, Calendar, User, ArrowLeft, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

const BLOG_POSTS: Record<string, any> = {
    'remont-na-pokrivi-sled-gradushka-kakvo-da-pravim': {
        title: 'Ремонт на покриви след градушка: Пълен наръчник за собственици',
        category: 'Ремонт на покриви',
        date: '02 Март, 2026',
        description: 'Научете как да действате след градушка. Инспекция на покрива, застрахователни събития и професионален ремонт на счупени керемиди от Ирис Билд.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Градушката е едно от най-разрушителните климатични явления за българските покриви. В тази статия ще разгледаме как да разпознаете щетите и какъв е правилният ред за <strong>ремонт на покриви след градушка</strong> в София и страната.</p>
            
            <h2>1. Първоначална инспекция: Какво да търсите?</h2>
            <p>Често щетите от градушка не са видими от земята. Дори малки пукнатини в керемидите могат да доведат до големи течове при следващия дъжд. Нашите екипи в София и Пловдив често се сблъскват с т.нар. "скрити дефекти" – микропукнатини, които компрометират цялостта на покрива.</p>
            <p>Проверете улуците за парченца от керемиди и посипка. Ако намерите значително количество, това е сигурен знак, че Вашият покрив има нужда от професионална инспекция. Вижте нашите <a href="/services/remont-na-pokrivi">услуги за ремонт</a> за повече информация.</p>

            <h2>2. Рисковете при отлагане на ремонта</h2>
            <p>Много собственици чакат да се появи теч, преди да потърсят майстор. Това е грешка. Влагата, проникнала през пукнатините, води до гниене на дървената скара. Един навременен частичен ремонт с подмяна на счупени керемиди е десетки пъти по-евтин от изграждането на <a href="/services/novi-pokrivi">нов покрив</a>.</p>

            <h2>3. Материали, които издържат на градушка</h2>
            <p>През 2026 г. препоръчваме използването на висококачествени керемиди от марки като <strong>Bramac</strong> или <strong>Tondach</strong>, които имат по-висока механична здравина. Бетонните керемиди на Bramac например показват отлични резултати при тестове за удар.</p>
            
            <h2>4. Професионално отстраняване на щетите</h2>
            <p>Ирис Билд предлага експресна реакция до 24 часа след бедствие. Нашият процес включва:</p>
            <ul>
                <li>Детайлно заснемане на щетите за застрахователя.</li>
                <li>Временно покриване за спиране на активни течове.</li>
                <li>Пълна подмяна на повредените елементи и укрепване на конструкцията.</li>
            </ul>
            <p>За професионална консултация и безплатен оглед, посетете нашата страница с <a href="/kontakti">КОНТАКТИ</a>.</p>
        `
    },
    'kak-da-sprem-tech-ot-pokriva-vremenno-i-traino': {
        title: 'Как да спрем теч от покрива: Временни и трайни решения',
        category: 'Хидроизолация',
        date: '02 Март, 2026',
        description: 'Спешно ръководство при теч от покрива. Как да реагирате веднага и каква хидроизолация да изберете за трайна защита.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Течът от покрива е аварийна ситуация, която изисква незабавна намеса. Научете как да минимизирате щетите и какви са стъпките към трайна <strong>хидроизолация на покриви</strong>.</p>
            
            <h2>1. Спешни мерки при теч</h2>
            <p>Ако видите петно на тавана, първото нещо е да локализирате мястото. Помнете, че водата често се стича по гредите и мястото на теча в подпокривното пространство може да е на метри от петното в стаята. Използваме съдове за събиране на водата и незабавно потърсете <a href="/services/avariini-remonti">авариен ремонт на покриви</a>.</p>

            <h2>2. Временни решения vs Трайни поправки</h2>
            <p>Найлоните и "закърпването" с битумен силикон са решения за няколко дни. Единственият начин да забравите за проблема е професионалното полагане на хидроизолационни мембрани. В Ирис Билд използваме италиански и чешки воалити с висока плътност.</p>

            <h2>3. Избор на правилната хидроизолация</h2>
            <p>За плоски покриви в София препоръчваме газопламъчно лепене на два слоя. За тераси и по-сложни геометрии най-доброто решение е течната гума. Тя създава безшевно покритие, което е 100% водонепропускливо. Проверете нашите актуални <a href="/ceni">цени за хидроизолация</a>.</p>

            <h2>4. Защо да изберете Ирис Билд?</h2>
            <p>Ние даваме 15 години гаранция, защото знаем как да подготвим основата. Чистим, грундираме и полагаме материалите по стриктна технология. Не чакайте следващия дъжд – обадете ни се за безплатен оглед още днес!</p>
        `
    },
    'sravnenie-na-keremidi-bramac-tondach-ili-kebe': {
        title: 'Брамак, Тондах или Кебе: Кои са най-добрите керемиди за България?',
        category: 'Нови покриви',
        date: '02 Март, 2026',
        description: 'Експертно сравнение на Bramac, Tondach и Kebe. Кой материал е най-подходящ за Вашия покрив в София, Варна или Пловдив?',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Изборът на керемиди е най-важното решение при <strong>изграждането на нов покрив</strong>. Днес ще сравним трите най-популярни марки в България – Bramac, Tondach и Kebe.</p>
            
            <h2>1. Bramac (Брамак) – Бетонната мощ</h2>
            <p>Bramac са лидери при бетонните керемиди. Техните предимства са изключителната здравина и устойчивост на градушка. Те стават по-здрави с времето и имат отлична шумоизолация. Идеални са за райони с тежки зими като София и Кюстендил.</p>

            <h2>2. Tondach (Тондах) – Класическата керамика</h2>
            <p>Ако търсите традиция и естествен материал, Tondach е Вашият избор. Керамичните керемиди "дишат" и осигуряват перфектен микроклимат в подпокривното пространство. Те са по-леки от бетонните, което е предимство при <a href="/services/nadstroika-na-tavani">надстройка на тавани</a>.</p>

            <h2>3. Kebe (Кебе) – Гръцкото качество на добра цена</h2>
            <p>Kebe предлагат отлично съотношение цена-качество. Тяхната керамика е популярна в Южна България и по Черноморието заради устойчивостта си на високи температури и солен въздух. Подходящи са за <a href="/gradove/varna">Варна</a>, Бургас и Благоевград.</p>

            <h2>Заключение: Какво да изберете?</h2>
            <p>Изборът зависи от Вашия бюджет и тип конструкция. В Ирис Билд работим и с трите марки и можем да Ви консултираме на място. Вижте нашето портфолио в <a href="/galeria">ГАЛЕРИЯ</a> и изберете модела, който Ви харесва най-много. Обадете се за директна оферта от вносител!</p>
        `
    },
    'kak-da-izberem-maistor-za-remont-na-pokrivi-v-sofia': {
        title: 'Как да изберем правилния майстор за ремонт на покриви в София?',
        category: 'Ремонт на покриви',
        date: '28 Февруари, 2026',
        description: 'Научете как да изберете най-добрия майстор за ремонт на покриви в София. Съвети за договори, гаранции и материали от ИРИС БИЛД.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Ремонтът на покрива е една от най-важните инвестиции, които ще направите за вашия дом. Когато става въпрос за <strong>ремонт на покриви в София</strong>, конкуренцията е голяма, но как да разпознаете истинските професионалисти?</p>
            
            <h2>1. Проверете опита и репутацията на фирмата</h2>
            <p>Винаги търсете фирми с доказан стаж. ИРИС БИЛД ИНЖЕНЕРИНГ разполага с над 15 години опит в сектора. Разгледайте завършените обекти в секцията ни "Галерия".</p>

            <h2>2. Писмена гаранция и легитимен договор</h2>
            <p>Истинският професионалист не се страхува да застане зад работата си. Ние предлагаме до 15 години писмена гаранция за всеки наш обект. Вижте актуалните ни <a href="/ceni">цени за ремонт на покриви</a>, за да се убедите в прозрачността на нашето предложение.</p>

            <h2>Заключение: Сигурността е на първо място</h2>
            <p>Не рискувайте с неопитни екипи. Покривът е защитата на вашия дом. Изберете качеството и опита на ИРИС БИЛД ИНЖЕНЕРИНГ.</p>
        `
    },
    'ceni-za-remont-na-pokrivi-2026-kakvo-da-ochakvame': {
        title: 'Цени за ремонт на покриви през 2026: Пълен наръчник',
        category: 'Ремонт на покриви',
        date: '26 Февруари, 2026',
        description: 'Разберете актуалните цени за ремонт на покриви през 2026. Труд, материали и регионални разлики в София, Варна и Бургас.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Пазарът на строителни услуги се променя динамично. В тази статия ще разгледаме актуалните <strong>цени за ремонт на покриви</strong> през 2026 година и как да планирате бюджета си ефективно.</p>
            
            <h2>Фактори, влияещи на цената през 2026</h2>
            <p>Цената на ремонта зависи от няколко основни компонента: площта на покрива, вида на керемидите и сложността на конструкцията. Качественият ремонт е инвестиция, която ви спестява пари в дългосрочен план.</p>
            
            <h2>Как да получите най-добрата оферта?</h2>
            <p>Най-добрият начин е чрез директен контакт с изпълнителя. Избягвайте посредници. Ние предлагаме директни цени и безплатен оглед в цялата страна.</p>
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
                            <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 uppercase tracking-tighter leading-[1.1]">
                                {post.title}
                            </h1>

                            <div className="flex flex-wrap items-center gap-8 text-slate-400 text-xs font-black uppercase tracking-widest mb-12 border-b border-slate-100 pb-8">
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-5 h-5 text-[#efc802]" /> {post.date}
                                </div>
                                <div className="flex items-center gap-2">
                                    <User className="w-5 h-5 text-[#efc802]" /> Ирис Билд
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="w-5 h-5 text-[#efc802]" /> 15 мин четене
                                </div>
                            </div>

                            <article className="prose prose-slate prose-lg md:prose-xl max-w-none 
                                prose-headings:uppercase prose-headings:font-black prose-headings:tracking-tighter prose-headings:text-slate-900
                                prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-h2:border-l-8 prose-h2:border-[#efc802] prose-h2:pl-6
                                prose-p:text-slate-600 prose-p:leading-relaxed prose-p:mb-6
                                prose-strong:text-slate-900 prose-strong:font-black
                                prose-ul:list-none prose-ul:pl-0
                                prose-li:relative prose-li:pl-8 prose-li:before:content-['✓'] prose-li:before:absolute prose-li:before:left-0 prose-li:before:text-[#efc802] prose-li:before:font-black
                                prose-a:text-[#efc802] prose-a:no-underline hover:prose-a:underline
                            ">
                                <div dangerouslySetInnerHTML={{ __html: post.content }} />
                            </article>
                        </div>

                        <div className="lg:col-span-4 space-y-8">
                            <div className="sticky top-32">
                                <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
                                    <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#efc802]/10 rounded-full blur-3xl"></div>
                                    <h3 className="text-2xl font-black mb-6 uppercase tracking-tighter">Нуждаете се от оглед?</h3>
                                    <p className="text-slate-400 text-sm mb-8 font-medium leading-relaxed">
                                        Свържете се с нашите майстори още сега за професионална консултация и безплатен оглед в рамките на 24 часа.
                                    </p>
                                    <div className="space-y-4">
                                        <a 
                                            href="tel:+359892041499" 
                                            className="flex items-center justify-center gap-3 bg-[#efc802] text-black w-full py-5 rounded-2xl font-black text-lg hover:scale-[1.02] transition-all shadow-lg active:scale-95 whitespace-nowrap"
                                        >
                                            <Phone className="w-5 h-5" />
                                            0892 041 499
                                        </a>
                                        <div className="flex flex-col gap-4 mt-8">
                                            <div className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-slate-300">
                                                <ShieldCheck className="w-4 h-4 text-[#efc802]" /> 15г. Гаранция
                                            </div>
                                            <div className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-slate-300">
                                                <CheckCircle2 className="w-4 h-4 text-[#efc802]" /> 24/7 Реакция
                                            </div>
                                        </div>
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