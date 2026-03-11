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
            <p>Проверете улуците за парченца от керемиди и посипка. Ако намерите значително количество, това е сигурен знак, че Вашият покрив има нужда от професионална инспекция.</p>

            <h2>2. Рисковете при отлагане на ремонта</h2>
            <p>Много собственици чакат да се появи теч, преди да потърсят майстор. Това е грешка. Влагата, проникнала през пукнатините, води до гниене на дървената скара. Един навременен частичен ремонт с подмяна на счупени керемиди е десетки пъти по-евтин от изграждането на нов покрив.</p>

            <h2>3. Материали, които издържат на градушка</h2>
            <p>През 2026 г. препоръчваме използването на висококачествени керемиди от марки като <strong>Bramac</strong> или <strong>Tondach</strong>, които имат по-висока механична здравина.</p>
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
            <p>Ако видите петно на тавана, първото нещо е да локализирате мястото. Помнете, че водата често се стича по гредите и мястото на теча в подпокривното пространство може да е на метри от петното в стаята. Използваме съдове за събиране на водата и незабавно потърсете авариен ремонт.</p>

            <h2>2. Временни решения vs Трайни поправки</h2>
            <p>Найлоните и "закърпването" con битумен силикон са решения за няколко дни. Единственият начин да забравите за проблема е професионалното полагане на хидроизолационни мембрани. В Ирис Билд използваме италиански и чешки воалити с висока плътност.</p>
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
            <p>Bramac са лидери при бетонните керемиди. Техните предимства са изключителната здравина и устойчивост на градушка. Те стават по-здрави с времето и имат отлична шумоизолация.</p>

            <h2>2. Tondach (Тондах) – Класическата керамика</h2>
            <p>Ако търсите традиция и естествен материал, Tondach е Вашият избор. Керамичните керемиди "дишат" и осигуряват перфектен микроклимат в подпокривното пространство.</p>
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
            <p>Винаги търсете фирми con доказан стаж. ИРИС БИЛД ИНЖЕНЕРИНГ разполага con над 15 години опит в сектора. Разгледайте завършените обекти в секцията ни "Галерия".</p>

            <h2>2. Писмена гаранция и легитимен договор</h2>
            <p>Истинският професионалист не се страхува да застане зад работата si. Ние предлагаме до 15 години писмена гаранция за всеки наш обект.</p>
        `
    },
    'ceni-za-remont-na-pokrivi-2026-kakvo-da-ochakvame': {
        title: 'Цени за ремонт на покриви през 2026: Пълен наръчник',
        category: 'Ремонт на покриви',
        date: '26 Февруари, 2026',
        description: 'Разберете актуалните цени за ремонт на покриви през 2026. Труд, материали и регионални разлики в София, Варна и Бургас.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Пазарът на строителни услуги се променя динамично. В тази статия ще разгледаме актуалните <strong>цени за ремонт на покриви</strong> през 2026 година и как да планирате бюджета si ефективно.</p>
            
            <h2>Фактори, влияещи на цената през 2026</h2>
            <p>Цената на ремонта зависи от няколко основни компонента: площта на покрива, вида на керемидите и сложността на конструкцията. Качественият ремонт е инвестиция, която ви спестява пари в дългосрочен план.</p>
        `
    },
    'poddrujka-na-pokriva-prez-zimata-ledeni-visulki': {
        title: 'Поддръжка на покрива през зимата: Как да избегнем ледени висулки',
        category: 'Съвети',
        date: '04 Март, 2026',
        description: 'Зимата е истинско изпитание за покрива. Научете как да предотвратите образуването на ледени язовири и опасни висулки.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Зимните месеци в България могат да бъдат сурови. Натрупването на сняг и лед върху покривната конструкция не е само въпрос на естетика, а на структурна безопасност.</p>
            <h2>Ледените язовири – тихият убиец</h2>
            <p>Леден язовир се образува, когато топлината от тавана разтапя снега, а водата замръзва отново при стрехите.</p>
        `
    },
    'kak-letnite-jegi-vliiat-na-pokriva': {
        title: 'Как летните жеги влияят на Вашия покрив и как да го защитите',
        category: 'Хидроизолация',
        date: '06 Март, 2026',
        description: 'Високите температури през юли и август могат да "изпекат" Вашата хидроизолация. Вижте как да удължите живота на покрива si.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">В България летните температури често надхвърлят 40 градуса. На повърхността на покрива те могат да достигнат до 70-80 градуса.</p>
            <h2>Напукване на битумната хидроизолация</h2>
            <p>Старите видове воалит без UV защита бързо губят еластичността si и се напукват.</p>
        `
    },
    'zashtita-na-pokriva-ot-silni-vetrove-i-buri': {
        title: 'Защита на покрива от силни ветрове и бури: Какво трябва да знаете',
        category: 'Ремонт на покриви',
        date: '08 Март, 2026',
        description: 'Силните пориви на вятъра могат буквално да "отлепят" покрива. Научете как да го закрепите здраво.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Пролетните и есенните бури в България стават все по-интензивни. Вятърът търси и най-малката пролука.</p>
            <h2>Укрепване на крайните елементи</h2>
            <p>Най-уязвими са челните дъски и капаците.</p>
        `
    },
    'pochistvane-na-ulutzi-esen-vajnost': {
        title: 'Защо почистването на улуците през есента е критично за покрива',
        category: 'Тенекеджийски услуги',
        date: '10 Март, 2026',
        description: 'Запушените улуци са основна причина за течове през зимата. Не чакайте първия сняг.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Есента носи красиви цветове, но и много паднали листа, които се събират във Вашите улуци.</p>
            <h2>Преливане и подлизване</h2>
            <p>Когато улукът е пълен con листа, водата прелива и често се просмуква зад челната дъска.</p>
        `
    },
    'proletna-inspektziia-na-pokriva-spisuk': {
        title: 'Пролетна инспекция на покрива: Пълен списък със стъпки за собственици',
        category: 'Съвети',
        date: '11 Март, 2026',
        description: 'След зимата покривът има нужда от преглед. Вижте нашия списък за проверка, за да хванете проблемите рано.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Пролетта е идеалното време да оцените щетите от зимните студове.</p>
            <h2>Списък за проверка</h2>
            <p>Проверете за счупени керемиди, състояние на капаците и нови петна по тавана.</p>
        `
    },
    'bitumni-shindli-vs-metalni-keremidi-sravnenie': {
        title: 'Битумни шиндли vs Метални керемиди: Пълно сравнение',
        category: 'Нови покриви',
        date: '12 Март, 2026',
        description: 'Разберете разликите между битумни шиндли и метални керемиди.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Когато планирате изграждане на нов покрив, изборът между шиндли и метал е водещ.</p>
            <h2>Метални керемиди</h2>
            <p>Изключително леки и здрави, подходящи за всякакви конструкции.</p>
        `
    },
    'toploizolacia-na-pokriva-kak-da-spestim-ot-smetki': {
        title: 'Топлоизолация на покрива: Как да спестите до 30% от сметките',
        category: 'Съвети',
        date: '13 Март, 2026',
        description: 'Инвестицията в топлоизолация на покрива се изплаща бързо.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Над 25% от топлината се губи през покрива. Правилната изолация е ключът.</p>
            <h2>Минерална вата</h2>
            <p>Най-добрият материал за изолация на подпокривно пространство.</p>
        `
    },
    'predimstva-na-metalnite-keremidi-izgrajdane-na-pokriv': {
        title: 'Предимства на металните керемиди при изграждане на нов покрив',
        category: 'Нови покриви',
        date: '24 Февруари, 2026',
        description: 'Защо металните керемиди стават все по-популярни при новото строителство в България.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Металните керемиди са модерно и ефективно решение за всеки нов покрив.</p>
            <h2>Дълготрайност и стил</h2>
            <p>Те предлагат отлична визия и изключителна устойчивост на атмосферни влияния.</p>
        `
    },
    'hidroizolacia-na-pokrivi-zashto-e-vajna-za-doma': {
        title: 'Хидроизолация на покриви: Защо е критична за вашия дом?',
        category: 'Хидроизолация',
        date: '21 Февруари, 2026',
        description: 'Предотвратете течовете и влагата навреме con качествена хидроизолация.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Хидроизолацията е най-важната защита на вашия дом от разрушителната сила на водата.</p>
            <h2>Видове воалити</h2>
            <p>Работим con най-добрите италиански и чешки мембрани за максимална защита.</p>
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
                                        Свържете се con нашите майстори още сега за професионална консултация и безплатен оглед в рамките на 24 часа.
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
