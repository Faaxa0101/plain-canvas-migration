
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Phone, Calendar, User, ArrowLeft, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

const BLOG_POSTS: Record<string, any> = {
    'toploizolacia-na-pokriva-kak-da-spestim-ot-smetki': {
        title: 'Топлоизолация на покрива: Как да спестите до 30% от сметките',
        category: 'Съвети',
        date: '13 Март, 2026',
        description: 'Инвестицията в топлоизолация на покрива се изплаща бързо чрез намалени сметки за отопление и охлаждане.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Над 25% от топлината в една къща се губи през покрива. Правилната топлоизолация е най-лесният начин да намалите сметките си за енергия и да подобрите комфорта у дома.</p>
            <h2>Защо топлоизолацията е важна?</h2>
            <p>През зимата топлият въздух се издига нагоре и ако покривът не е изолиран, той просто излиза навън. През лятото пък слънцето нагрява покрива до 80 градуса, което прави подпокривните пространства непоносими за живеене без климатик.</p>
            <p>Ние от Ирис Билд препоръчваме използването на минерална вата или експандиран полистирол с висока плътност за максимален ефект.</p>
        `
    },
    'bitumni-shindli-vs-metalni-keremidi-sravnenie': {
        title: 'Битумни шиндли vs Метални керемиди: Пълно сравнение',
        category: 'Нови покриви',
        date: '12 Март, 2026',
        description: 'Разберете разликите между битумни шиндли и метални керемиди за вашия нов покрив.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Когато планирате изграждане на нов покрив, изборът между шиндли и метал е един от най-трудните. Днес ще разгледаме плюсовете и минусите на двата материала.</p>
            <h2>1. Метални керемиди - Лекота и здравина</h2>
            <p>Металните керемиди са изключително леки, което ги прави идеални за стари конструкции, които не могат да носят тежкия бетон или керамика. Те са бързи за монтаж и имат дълъг живот.</p>
            <h2>2. Битумни шиндли - Гъвкавост и тишина</h2>
            <p>Шиндлите са перфектни за покриви със сложна геометрия. Те осигуряват отлична шумоизолация при дъжд и са изключително устойчиви на вятър, ако са монтирани правилно.</p>
        `
    },
    'proletna-inspektziia-na-pokriva-spisuk': {
        title: 'Пролетна инспекция на покрива: Пълен списък със стъпки за собственици',
        category: 'Съвети',
        date: '11 Март, 2026',
        description: 'След зимата покривът има нужда от преглед. Вижте нашия списък за проверка, за да хванете проблемите рано.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Пролетта е идеалното време да оцените щетите от зимните студове и натрупания сняг. Една бърза проверка може да ви спести хиляди левове от бъдещи ремонти.</p>
            <h2>Какво да проверите?</h2>
            <ul>
                <li>Разместени или счупени керемиди вследствие на лед.</li>
                <li>Състоянието на обшивките около комините.</li>
                <li>Целостта на улуците и водосточните тръби.</li>
                <li>Наличие на мухъл или влага в подпокривното пространство.</li>
            </ul>
        `
    },
    'pochistvane-na-ulutzi-esen-vajnost': {
        title: 'Защо почистването на улуците през есента е критично за покрива',
        category: 'Тенекеджийски услуги',
        date: '10 Март, 2026',
        description: 'Запушените улуци са основна причина за течове през зимата. Не чакайте първия сняг.',
        content: `
            <p>Есента носи красиви цветове, но и много паднали листа, които се събират във Вашите улуци. Ако те не бъдат почистени навреме, водата започва да прелива и да подмива основите на къщата или да влиза под челната дъска.</p>
        `
    },
    'zashtita-na-pokriva-ot-silni-vetrove-i-buri': {
        title: 'Защита на покрива от силни ветрове и бури: Какво трябва да знаете',
        category: 'Ремонт на покриви',
        date: '08 Март, 2026',
        description: 'Силните пориви на вятъра могат буквално да "отлепят" покрива. Научете как да го закрепите здраво.',
        content: `
            <p>Пролетните и есенните бури в България стават все по-интензивни. Вятърът търси и най-малката пролука в покритието, за да създаде повдигаща сила. Правилното укрепване на челната дъска и капаците е от ключово значение.</p>
        `
    },
    'kak-letnite-jegi-vliiat-na-pokriva': {
        title: 'Как летните жеги влияят на Вашия покрив и как да го защитите',
        category: 'Хидроизолация',
        date: '06 Март, 2026',
        description: 'Високите температури могат да повредят покривното покритие. Научете как да го защитите.',
        content: `
            <p>В България летните температури често надхвърлят 40 градуса. На повърхността на покрива те могат да достигнат до 70-80 градуса. Това води до термично разширение и напукване на некачествените хидроизолации.</p>
        `
    },
    'poddrujka-na-pokriva-prez-zimata-ledeni-visulki': {
        title: 'Поддръжка на покрива през зимата: Как да избегнем ледени висулки',
        category: 'Съвети',
        date: '04 Март, 2026',
        description: 'Зимата е истинско изпитание за покрива. Научете как да предотвратите образуването на ледени язовири.',
        content: `
            <p>Натрупването на сняг и лед върху покривната конструкция не е само въпрос на естетика, а на структурна безопасност. Ледените язовири се образуват, когато топлината от къщата разтапя снега на покрива, а той замръзва отново при улука.</p>
        `
    },
    'remont-na-pokrivi-sled-gradushka-kakvo-da-pravim': {
        title: 'Ремонт на покриви след градушка: Пълен наръчник за собственици',
        category: 'Ремонт на покриви',
        date: '02 Март, 2026',
        description: 'Научете как да действате след градушка. Инспекция на покрива, застрахователни събития и професионален ремонт от Ирис Билд.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Градушката е едно от най-разрушителните климатични явления за българските покриви. Често щетите не са видими от земята, но дори малки пукнатини могат да доведат до големи течове.</p>
            <h2>1. Първоначална инспекция</h2>
            <p>Проверете улуците за парченца от керемиди и посипка. Ако намерите значително количество, това е сигурен знак, че Вашият покрив има нужда от професионална инспекция.</p>
        `
    },
    'kak-da-sprem-tech-ot-pokriva-vremenno-i-traino': {
        title: 'Как да спрем теч от покрива: Временни и трайни решения',
        category: 'Хидроизолация',
        date: '02 Март, 2026',
        description: 'Спешно ръководство при теч от покрива. Как да реагирате веднага и каква хидроизолация да изберете.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Течът от покрива е аварийна ситуация, която изисква незабавна намеса. Научете как да минимизирате щетите и какви са стъпките към трайна хидроизолация.</p>
            <h2>1. Спешни мерки при теч</h2>
            <p>Ако видите петно на тавана, първото нещо е да локализирате мястото. Помнете, че водата често се стича по гредите и мястото на теча може да е на метри от петното в стаята.</p>
        `
    },
    'sravnenie-na-keremidi-bramac-tondach-ili-kebe': {
        title: 'Брамак, Тондах или Кебе: Кои са най-добрите керемиди за България?',
        category: 'Нови покриви',
        date: '02 Март, 2026',
        description: 'Експертно сравнение на Bramac, Tondach и Kebe. Кой материал е най-подходящ за Вашия покрив?',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Изборът на керемиди е най-важното решение при изграждането на нов покрив. Днес ще сравним трите най-популярни марки в България.</p>
            <h2>1. Bramac (Брамак) – Бетонната мощ</h2>
            <p>Bramac са лидери при бетонните керемиди. Техните предимства са изключителната здравина и устойчивост на градушка.</p>
        `
    },
    'kak-da-izberem-maistor-za-remont-na-pokrivi-v-sofia': {
        title: 'Как да изберем правилния майстор за ремонт на покриви в София?',
        category: 'Ремонт на покриви',
        date: '28 Февруари, 2026',
        description: 'Научете как да изберете най-добрия майстор за ремонт на покриви в София. Съвети за договори и гаранции.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Ремонтът на покрива е една от най-важните инвестиции. Търсете фирми с доказан стаж и писмена гаранция.</p>
        `
    },
    'ceni-za-remont-na-pokrivi-2026-kakvo-da-ochakvame': {
        title: 'Цени за ремонт на покриви през 2026: Пълен наръчник',
        category: 'Ремонт на покриви',
        date: '26 Февруари, 2026',
        description: 'Разберете актуалните цени за ремонт на покриви през 2026. Труд, материали и регионални разлики.',
        content: `
            <p>Цената на ремонта зависи от няколко основни компонента: площта на покрива, вида на керемидите и сложността на конструкцията.</p>
        `
    },
    'predimstva-na-metalnite-keremidi-izgrajdane-na-pokriv': {
        title: 'Предимства на металните керемиди при изграждане на нов покрив',
        category: 'Нови покриви',
        date: '24 Февруари, 2026',
        description: 'Защо металните керемиди стават все по-популярни при новото строителство.',
        content: `
            <p>Металните керемиди са модерно, леко и дълготрайно решение за всеки нов покрив в България.</p>
        `
    },
    'hidroizolacia-na-pokrivi-zashto-e-vajna-za-doma': {
        title: 'Хидроизолация на покриви: Защо е критична за вашия дом?',
        category: 'Хидроизолация',
        date: '21 Февруари, 2026',
        description: 'Предотвратете течовете и влагата навреме с качествена хидроизолация.',
        content: `
            <p>Хидроизолацията е най-важната защита на вашия дом от разрушителната сила на водата.</p>
        `
    }
};

export async function generateMetadata({ params }: { params: any }): Promise<Metadata> {
    const { slug } = await params;
    const post = BLOG_POSTS[slug];
    if (!post) return { title: 'Post Not Found' };

    return {
        title: `${post.title} | Блог на ИРИС БИЛД`,
        description: post.description || post.content.replace(/<[^>]*>/g, '').substring(0, 160),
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
