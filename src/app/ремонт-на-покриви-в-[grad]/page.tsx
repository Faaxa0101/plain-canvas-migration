import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Phone, CheckCircle2, ShieldCheck, Star, ArrowRight, MapPin, Clock, Wrench, Home, Building2, Layers } from 'lucide-react';
import type { Metadata } from 'next';

const CITIES: Record<string, string> = {
    'асеновград': 'Асеновград',
    'белослав': 'Белослав',
    'берковица': 'Берковица',
    'благоевград': 'Благоевград',
    'божурище': 'Божурище',
    'ботевград': 'Ботевград',
    'бургас': 'Бургас',
    'варна': 'Варна',
    'велико-търново': 'Велико Търново',
    'велинград': 'Велинград',
    'видин': 'Видин',
    'враца': 'Враца',
    'габрово': 'Габрово',
    'гоце-делчев': 'Гоце Делчев',
    'девня': 'Девня',
    'димитровград': 'Димитровград',
    'добрич': 'Добрич',
    'дупница': 'Дупница',
    'елин-пелин': 'Елин Пелин',
    'ихтиман': 'Ихтиман',
    'казанлък': 'Казанлък',
    'карлово': 'Карлово',
    'козлодуй': 'Козлодуй',
    'костинброд': 'Костинброд',
    'кричим': 'Кричим',
    'кърджали': 'Кърджали',
    'кюстендил': 'Кюстендил',
    'ловеч': 'Ловеч',
    'лом': 'Лом',
    'мездра': 'Мездра',
    'монтана': 'Монтана',
    'нови-пазар': 'Нови Пазар',
    'омуртаг': 'Омуртаг',
    'пазарджик': 'Пазарджик',
    'панагюрище': 'Панагюрище',
    'перник': 'Перник',
    'пещера': 'Пещера',
    'плевен': 'Плевен',
    'пловдив': 'Пловдив',
    'поморие': 'Поморие',
    'попово': 'Попово',
    'провадия': 'Провадия',
    'първомай': 'Първомай',
    'раднево': 'Раднево',
    'радомир': 'Радомир',
    'разград': 'Разград',
    'раковски': 'Раковски',
    'русе': 'Русе',
    'самоков': 'Самоков',
    'сандански': 'Сандански',
    'свиленград': 'Свиленград',
    'свищов': 'Свищов',
    'севлиево': 'Севлиево',
    'септември': 'Септември',
    'силистра': 'Силистра',
    'симитли': 'Симитли',
    'сливен': 'Сливен',
    'смолян': 'Смолян',
    'сопот': 'Сопот',
    'софия': 'София',
    'стара-загора': 'Стара Загора',
    'троян': 'Троян',
    'търговище': 'Търговище',
    'хасково': 'Хасково',
    'червен-бряг': 'Червен Бряг',
    'чирпан': 'Чирпан',
    'шумен': 'Шумен',
    'ямбол': 'Ямбол',
};

function getCity(grad: string): string | null {
    const decoded = decodeURIComponent(grad).toLowerCase();
    return CITIES[decoded] || null;
}

export async function generateStaticParams() {
    return Object.keys(CITIES).map((city) => ({ grad: city }));
}

export async function generateMetadata({ params }: { params: any }): Promise<Metadata> {
    const { grad } = await params;
    const city = getCity(grad);
    if (!city) return { title: 'Страницата не е намерена' };

    return {
        title: `Ремонт на покриви | ${city} | Ирис Билд`,
        description: `Ремонт на покриви в ${city} от 8 €/кв.м  частичен или основен, с Ирис Билд Инженеринг. Хидроизолация, керемиди, нови покриви. Безплатен оглед, писмена гаранция 15г. Тел: 0892 041 499.`,
        keywords: [
            `ремонт на покриви в ${city}`,
            `ремонт покриви ${city}`,
            `покривни майстори ${city}`,
            `хидроизолация ${city}`,
            `цени ремонт покрив ${city} 2026`,
        ],
        alternates: {
            canonical: `https://pokrivniteremonti.com/ремонт-на-покриви-в-${grad}`,
        },
    };
}

export default async function RemontVGradPage({ params }: { params: any }) {
    const { grad } = await params;
    const city = getCity(grad);
    if (!city) notFound();

    const baseUrl = 'https://pokrivniteremonti.com';

    const schemaFAQ = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
            { '@type': 'Question', name: `Колко струва ремонт на покрив в ${city}?`, acceptedAnswer: { '@type': 'Answer', text: `Частичен ремонт от 300 лв., цялостна хидроизолация от 35 лв./кв.м. Безплатен оглед и точна оферта в рамките на 24 часа.` } },
            { '@type': 'Question', name: `Колко бързо може да пристигне екип в ${city}?`, acceptedAnswer: { '@type': 'Answer', text: `При планови ремонти — оглед до 24–48 часа. При аварии — реакция до 90 минути чрез нашата 24/7 аварийна линия 0892 041 499.` } },
            { '@type': 'Question', name: 'Каква гаранция давате?', acceptedAnswer: { '@type': 'Answer', text: '15 години писмена гаранция за цялостни ремонти и хидроизолации. 10 години за частични интервенции. Гаранцията е персонална и обвързва фирмата с конкретния обект.' } },
            { '@type': 'Question', name: 'Нужно ли е разрешение за ремонт на покрив?', acceptedAnswer: { '@type': 'Answer', text: 'Текущият ремонт не изисква разрешително по ЗУТ. Реконструкции, промяна на наклона или вида покритие изискват разрешение за строеж.' } },
            { '@type': 'Question', name: `Работите ли в кварталите около ${city}?`, acceptedAnswer: { '@type': 'Answer', text: `Да — обслужваме всички по-малки населени места в радиус от 50 км около ${city}. Транспортът на материали и екипа е включен в офертата.` } },
            { '@type': 'Question', name: 'Какво включва безплатният оглед?', acceptedAnswer: { '@type': 'Answer', text: 'Визуален преглед на покрива, термографска проверка за влага, оценка на конструктивното состояние и писмена препоръка — частичен или пълен ремонт. Без ангажимент от Ваша страна.' } },
        ],
    };

    const schemaBreadcrumb = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Начало', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: `Ремонт на Покриви в ${city}`, item: `${baseUrl}/ремонт-на-покриви-в-${grad}` },
        ],
    };

    const schemaLocalBusiness = {
        '@context': 'https://schema.org',
        '@type': 'RoofingContractor',
        name: 'Ирис Билд Инженеринг',
        telephone: '+359892041499',
        url: baseUrl,
        areaServed: { '@type': 'City', name: city },
        priceRange: '$$',
        openingHours: 'Mo-Su 00:00-24:00',
        hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: `Ремонт на покриви в ${city}`,
        },
    };

    const services = [
        {
            icon: Layers,
            title: 'Хидроизолация',
            desc: `Полагане на SBS и APP битумни мембрани при плоски покриви в ${city}. Заварен шев с гаранция за водоплътност.`,
            href: '/services/hidroizolacia',
        },
        {
            icon: Home,
            title: 'Ремонт на скатен покрив',
            desc: `Подмяна на счупени керемиди, тенекеджийски детайли и билни капаци. Работим с Bramac, Tondach и Kebe.`,
            href: '/services/remont-na-pokrivi',
        },
        {
            icon: Wrench,
            title: 'Частичен ремонт',
            desc: `Точна термографска диагностика на течове и локализирана интервенция. Без ненужно разкриване на здрави зони.`,
            href: '/services/chastichen-remont-na-pokrivi',
        },
        {
            icon: Building2,
            title: 'Нов покрив',
            desc: `Изграждане на гредоред, OSB плоскост и покривно покритие от нулата. Инженерно проектиране и монтаж.`,
            href: '/services/novi-pokrivi',
        },
    ];

    return (
        <div className="min-h-screen bg-white">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFAQ) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaBreadcrumb) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaLocalBusiness) }} />
            <Header />

            {/* Hero */}
            <div className="pt-28 sm:pt-32 pb-16 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#efc802]/5 rounded-full blur-[140px] translate-x-1/3 -translate-y-1/3 pointer-events-none" />
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl">
                        <div className="flex flex-wrap items-center gap-3 mb-8">
                            <span className="bg-[#efc802] text-black px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Покривни Ремонти</span>
                            <span className="flex items-center gap-1.5 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                                <MapPin className="w-3 h-3 text-[#efc802]" /> {city}, България
                            </span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-6 leading-[1.05]">
                            Ремонт на<br />покриви в<br />
                            <span className="text-[#efc802]">{city}</span>
                        </h1>
                        <p className="text-slate-300 text-lg sm:text-xl font-medium max-w-2xl leading-relaxed mb-10">
                            Сертифицирани екипи, работещи в {city} и региона. Безплатен оглед до 24 часа, писмена оферта и 15-годишна гаранция за всеки обект.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a href="tel:+359892041499" className="inline-flex items-center justify-center gap-3 bg-[#efc802] text-black px-10 py-5 rounded-2xl font-black text-xl hover:scale-105 transition-all shadow-2xl shadow-[#efc802]/20">
                                <Phone className="w-6 h-6" /> 0892 041 499
                            </a>
                            <Link href="/kontakti" className="inline-flex items-center justify-center gap-3 bg-white/10 text-white border border-white/20 px-10 py-5 rounded-2xl font-black text-xl hover:bg-white/20 transition-all">
                                БЕЗПЛАТЕН ОГЛЕД <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                        <div className="flex flex-wrap gap-6 mt-10 text-slate-400 text-xs font-black uppercase tracking-widest">
                            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#efc802]" /> 15г. Писмена Гаранция</span>
                            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#efc802]" /> Безплатен Оглед</span>
                            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#efc802]" /> Сертифицирани Материали</span>
                            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#efc802]" /> 2100+ Обекта</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    <div className="lg:col-span-8 space-y-16">

                        {/* Intro block */}
                        <div>
                            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-6 border-l-8 border-[#efc802] pl-6">
                                Защо да изберете Ирис Билд за ремонт на покриви в {city}?
                            </h2>
                            <p className="text-slate-600 leading-relaxed mb-4">
                                Когато търсите надеждна фирма за <strong>ремонт на покриви в {city}</strong>, изборът на изпълнител е може би най-важното решение. Покривът защитава всичко под него — конструкцията, имуществото, семейството. Некачественият ремонт не просто не решава проблема — той го влошава, причинявайки скрити влагови щети, гниене на гредоредите и мухъл в жилищните пространства.
                            </p>
                            <p className="text-slate-600 leading-relaxed mb-4">
                                Ирис Билд Инженеринг работи в {city} с постоянни мобилни екипи. Разполагаме с над 15 години опит и повече от 2 100 успешно завършени обекта в цяла България. Всеки <strong>ремонт на покрив в {city}</strong> се предхожда от безплатен оглед с термографска камера — за точна диагностика, без предположения.
                            </p>
                            <p className="text-slate-600 leading-relaxed">
                                Предлагаме пълен цикъл от услуги: от подмяна на единична керемида до цялостно изграждане на нов покрив. При нас получавате писмена <a href="/ceni" className="text-[#efc802] font-black underline">оферта с фиксирани цени</a> — без скрити такси и неприятни изненади след приключване на работата.
                            </p>
                        </div>

                        {/* Services */}
                        <div>
                            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-8 border-l-8 border-[#efc802] pl-6">
                                Услуги за ремонт на покриви в {city}
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {services.map(({ icon: Icon, title, desc, href }) => (
                                    <Link key={title} href={href} className="group bg-slate-50 hover:bg-slate-900 rounded-[1.5rem] p-7 border border-slate-100 hover:border-slate-900 transition-all duration-300">
                                        <div className="w-12 h-12 bg-[#efc802] rounded-xl flex items-center justify-center mb-5">
                                            <Icon className="w-6 h-6 text-black" />
                                        </div>
                                        <h3 className="text-base font-black text-slate-900 group-hover:text-white uppercase tracking-tight mb-2 transition-colors">{title}</h3>
                                        <p className="text-slate-500 group-hover:text-slate-400 text-sm leading-relaxed transition-colors">{desc}</p>
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* How we work */}
                        <div>
                            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-8 border-l-8 border-[#efc802] pl-6">
                                Как работим в {city}: От обаждането до гаранцията
                            </h2>
                            <div className="space-y-4">
                                {[
                                    {
                                        n: '1',
                                        title: 'Безплатен оглед и термографска диагностика',
                                        body: `Свалете се с нас на 0892 041 499 или заявете оглед онлайн. Инженер от Ирис Билд пристига в ${city} до 24 часа в работни дни. Използваме инфрачервена камера за картографиране на влагата — дори когато няма видим теч, термографията разкрива микропукнатините преди те да причинят сериозни щети.`,
                                    },
                                    {
                                        n: '2',
                                        title: 'Писмена оферта с фиксирана цена',
                                        body: `На база огледа изготвяме детайлна оферта в рамките на 24 часа. Тя включва: точна спецификация на материалите, времева рамка за изпълнение и обща цена без допълнителни такси. Не работим с устни договорки — всичко е в писмен документ.`,
                                    },
                                    {
                                        n: '3',
                                        title: 'Изпълнение от сертифициран екип',
                                        body: `Нашите майстори в ${city} са преминали специализирано обучение при доставчици Bramac, Tondach и General Membrane. Работим само с материали от сертифицирани партньори с доказан произход. При работата документираме всяка фаза с видео и снимки.`,
                                    },
                                    {
                                        n: '4',
                                        title: 'Приемане и писмена гаранция',
                                        body: `След завършване правим финален оглед заедно с Вас. Издаваме гаранционен документ с конкретна дата на изтичане, описание на ремонтираните зони и условия за покритие. Гаранцията е 15 години за цялостни ремонти и хидроизолации, 10 години за частични интервенции.`,
                                    },
                                ].map(({ n, title, body }) => (
                                    <div key={n} className="flex gap-5 bg-slate-50 rounded-[1.5rem] p-6 border border-slate-100">
                                        <div className="w-10 h-10 bg-[#efc802] rounded-xl flex items-center justify-center text-base font-black text-black shrink-0">{n}</div>
                                        <div>
                                            <h3 className="font-black text-slate-900 uppercase tracking-tight mb-2">{title}</h3>
                                            <p className="text-slate-500 text-sm leading-relaxed">{body}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Materials */}
                        <div>
                            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-6 border-l-8 border-[#efc802] pl-6">
                                Материали, с които работим в {city}
                            </h2>
                            <p className="text-slate-600 leading-relaxed mb-6">
                                Качеството на <strong>ремонта на покрива в {city}</strong> зависи в еднаква степен от майсторлъка на екипа и от вложените материали. Ние не правим компромис с нито едното.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
                                {[
                                    { label: 'Керемиди', brands: 'Bramac, Tondach, Kebe', note: 'Оригинални и съответстващи на съществуващото покритие' },
                                    { label: 'Хидроизолация', brands: 'General Membrane, Polyglass, Siplast', note: 'SBS битум 4–5 кг/кв.м за максимална трайност' },
                                    { label: 'Ламарина', brands: 'Pural, Plastisol, PVDF', note: 'Полимерно покритие с 50г. устойчивост на корозия' },
                                ].map(({ label, brands, note }) => (
                                    <div key={label} className="bg-slate-50 rounded-[1.5rem] p-5 border border-slate-100">
                                        <p className="text-xs font-black uppercase tracking-widest text-[#efc802] mb-2">{label}</p>
                                        <p className="font-black text-slate-900 text-sm mb-1">{brands}</p>
                                        <p className="text-slate-500 text-xs leading-relaxed">{note}</p>
                                    </div>
                                ))}
                            </div>
                            <p className="text-slate-600 leading-relaxed">
                                При избора на материали за конкретния обект в {city}, вземаме предвид: вида на покрива (скатен / плосък), климатичните условия в региона, наклона, излагането на вятър и UV радиация и текущото състояние на конструкцията. Вижте актуалните ни <a href="/ceni" className="text-[#efc802] font-black underline">цени за ремонт на покриви</a>.
                            </p>
                        </div>

                        {/* Problems we solve */}
                        <div>
                            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-6 border-l-8 border-[#efc802] pl-6">
                                Проблеми, които решаваме при покривите в {city}
                            </h2>
                            <p className="text-slate-600 leading-relaxed mb-6">
                                Всеки проблем с покрива има своя причина. Ние не просто кърпим симптома — диагностицираме коренната причина и я отстраняваме трайно.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {[
                                    { prob: 'Теч от покрива', sol: 'Термографска локализация + запечатване на истинския пробив, не само видимото петно.' },
                                    { prob: 'Счупени или липсващи керемиди', sol: 'Подмяна с идентичен модел. Проверка за съседни надигнати елементи при всяка интервенция.' },
                                    { prob: 'Стара или пукната хидроизолация', sol: 'Разкриване до здрав слой, праймиране и заваряване на нова SBS мембрана с тест-нож.' },
                                    { prob: 'Ръждясала или деформирана ламарина', sol: 'Подмяна с полимерно покрита ламарина. Уплътняване с полиуретанова лента на всички преходи.' },
                                    { prob: 'Теч около комин', sol: 'Тенекеджийски детайли по мярка с оловна или алуминиева пристанка. Запечатване с огнеустойчив силикон.' },
                                    { prob: 'Конденз и мухъл в тавана', sol: 'Изграждане или рехабилитация на подпокривна вентилация. Контралетви минимум 50 мм.' },
                                    { prob: 'Гниене на гредореда', sol: 'Подмяна на засегнатите греди с импрегнирана строителна дървесина. Третиране с биоцид.' },
                                    { prob: 'Запушени улуци и водостоци', sol: 'Механично почистване и профилактика. Монтаж на решетки против листа и гнезда.' },
                                ].map(({ prob, sol }) => (
                                    <div key={prob} className="bg-slate-50 rounded-[1.5rem] p-5 border border-slate-100">
                                        <div className="flex items-start gap-3">
                                            <CheckCircle2 className="w-5 h-5 text-[#efc802] shrink-0 mt-0.5" />
                                            <div>
                                                <p className="font-black text-slate-900 text-sm uppercase tracking-tight mb-1">{prob}</p>
                                                <p className="text-slate-500 text-xs leading-relaxed">{sol}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Pricing */}
                        <div>
                            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-6 border-l-8 border-[#efc802] pl-6">
                                Ориентировъчни цени за ремонт на покриви в {city}
                            </h2>
                            <p className="text-slate-600 leading-relaxed mb-6">
                                Точната цена се определя след оглед, но за ориентация — ето стандартните диапазони за 2026 г. Всички посочени цени включват материали и труд.
                            </p>
                            <div className="overflow-hidden rounded-[1.5rem] border border-slate-200">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="bg-slate-900 text-white">
                                            <th className="text-left px-6 py-4 font-black uppercase tracking-widest text-xs">Вид работа</th>
                                            <th className="text-right px-6 py-4 font-black uppercase tracking-widest text-xs">Ориентировъчна цена</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[
                                            { work: 'Подмяна на керемиди (до 10 бр.)', price: '80 – 200 лв.' },
                                            { work: 'Частичен ремонт на хидроизолация (до 10 кв.м)', price: '350 – 700 лв.' },
                                            { work: 'Цялостна хидроизолация на плосък покрив', price: '35 – 65 лв./кв.м' },
                                            { work: 'Пренареждане на скатен покрив', price: '25 – 45 лв./кв.м' },
                                            { work: 'Ремонт около комин', price: '300 – 650 лв.' },
                                            { work: 'Подмяна на улуци и водостоци (1 мл.)', price: '40 – 90 лв./мл' },
                                            { work: 'Нов покрив от нулата', price: 'от 120 лв./кв.м' },
                                        ].map(({ work, price }, i) => (
                                            <tr key={work} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                                                <td className="px-6 py-4 text-slate-700 font-medium">{work}</td>
                                                <td className="px-6 py-4 text-right font-black text-slate-900">{price}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <p className="text-slate-500 text-xs mt-3">* Цените са ориентировъчни за 2026 г. и могат да варират в зависимост от достъпа, вида покрив и региона. <a href="/ceni" className="text-[#efc802] font-black underline">Виж пълните цени</a>.</p>
                        </div>

                        {/* Why us stats */}
                        <div className="bg-slate-900 rounded-[2rem] p-10 text-white">
                            <h2 className="text-3xl font-black uppercase tracking-tighter mb-8 text-[#efc802]">
                                Ирис Билд в числа
                            </h2>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                                {[
                                    { n: '2 100+', label: 'Завършени обекта' },
                                    { n: '15г.', label: 'Писмена гаранция' },
                                    { n: '15+', label: 'Години опит' },
                                    { n: '24/7', label: 'Аварийна линия' },
                                ].map(({ n, label }) => (
                                    <div key={label} className="text-center">
                                        <p className="text-3xl font-black text-[#efc802] mb-1">{n}</p>
                                        <p className="text-slate-400 text-xs font-black uppercase tracking-widest">{label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* FAQ */}
                        <div>
                            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-8 border-l-8 border-[#efc802] pl-6">
                                Въпроси и отговори – Ремонт на покриви в {city}
                            </h2>
                            <div className="space-y-4">
                                {[
                                    {
                                        q: `Колко струва ремонт на покрив в ${city}?`,
                                        a: `Цената зависи от вида покрив, обема на работата и достъпа. Ориентировъчно: частичен ремонт от 300 лв., цялостна хидроизолация от 35 лв./кв.м. Безплатен оглед и точна оферта в рамките на 24 часа.`,
                                    },
                                    {
                                        q: `Колко бързо може да пристигне екип в ${city}?`,
                                        a: `При планови ремонти — оглед до 24–48 часа. При аварии (теч, откъсната ламарина) — реакция до 90 минути чрез нашата 24/7 аварийна линия 0892 041 499.`,
                                    },
                                    {
                                        q: 'Каква гаранция давате?',
                                        a: '15 години писмена гаранция за цялостни ремонти и хидроизолации. 10 години за частични интервенции. Гаранцията е персонална и обвързва фирмата с конкретния обект.',
                                    },
                                    {
                                        q: 'Нужно ли е разрешение за ремонт на покрив?',
                                        a: 'Текущият ремонт (подмяна на керемиди, кърпеж на хидроизолация) не изисква разрешително по ЗУТ. Реконструкции, промяна на наклона или вида покритие изискват разрешение за строеж.',
                                    },
                                    {
                                        q: `Работите ли в кварталите около ${city}?`,
                                        a: `Да — обслужваме и всички по-малки населени места в радиус от 50 км около ${city}. Транспортът на материали и екипа е включен в офертата.`,
                                    },
                                    {
                                        q: 'Какво включва безплатният оглед?',
                                        a: 'Визуален преглед на покрива, термографска проверка за влага (при наличен теч), оценка на конструктивното состояние и писмена препоръка — частичен или пълен ремонт. Без ангажимент от Ваша страна.',
                                    },
                                ].map(({ q, a }) => (
                                    <div key={q} className="bg-slate-50 rounded-[1.5rem] p-6 border border-slate-100">
                                        <h3 className="font-black text-slate-900 mb-2 text-base">{q}</h3>
                                        <p className="text-slate-500 text-sm leading-relaxed">{a}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Related reading */}
                        <div>
                            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-6 border-l-8 border-[#efc802] pl-6">
                                Полезни статии
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {[
                                    { href: '/blog/chastichen-remont-na-pokrivi-saveti-i-tehnologii-2026', label: '10 съвета за частичен ремонт на покрив' },
                                    { href: '/blog/speshen-remont-na-pokrivi-avariya-2026', label: 'Спешен ремонт при авария – ръководство' },
                                    { href: '/blog/ceni-za-remont-na-pokrivi-2026-kakvo-da-ochakvame', label: 'Цени за ремонт на покриви 2026' },
                                    { href: '/blog/kak-da-izberem-maistor-za-remont-na-pokrivi-v-sofia', label: 'Как да изберем майстор за покрив' },
                                    { href: '/blog/sravnenie-na-keremidi-bramac-tondach-ili-kebe', label: 'Сравнение: Bramac, Tondach или Kebe?' },
                                    { href: '/blog/proletna-inspektziia-na-pokriva-spisuk', label: 'Пролетна инспекция – контролен списък' },
                                ].map(({ href, label }) => (
                                    <Link key={href} href={href} className="flex items-center gap-3 bg-slate-50 hover:bg-[#efc802] rounded-xl p-4 border border-slate-100 hover:border-[#efc802] transition-all group">
                                        <ArrowRight className="w-4 h-4 text-[#efc802] group-hover:text-black shrink-0 transition-colors" />
                                        <span className="text-sm font-black text-slate-700 group-hover:text-black">{label}</span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-4">
                        <div className="sticky top-32 space-y-6">
                            {/* CTA */}
                            <div className="bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden">
                                <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#efc802]/10 rounded-full blur-3xl" />
                                <ShieldCheck className="w-8 h-8 text-[#efc802] mb-4" />
                                <h3 className="text-xl font-black uppercase tracking-tighter text-[#efc802] mb-3">
                                    Безплатен Оглед в {city}
                                </h3>
                                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                                    Обадете се сега или заявете онлайн. Инженер пристига до 24 часа.
                                </p>
                                <a href="tel:+359892041499" className="flex items-center justify-center gap-3 bg-[#efc802] text-black px-6 py-4 rounded-xl font-black text-lg hover:scale-105 transition-all w-full mb-3">
                                    <Phone className="w-5 h-5" /> 0892 041 499
                                </a>
                                <Link href="/kontakti" className="flex items-center justify-center gap-3 bg-white/10 text-white px-6 py-3 rounded-xl font-black text-sm hover:bg-white/20 transition-all w-full">
                                    ОНЛАЙН ЗАЯВКА
                                </Link>
                                <div className="mt-6 pt-6 border-t border-white/10 space-y-3">
                                    {[
                                        { icon: Clock, text: '24/7 Аварийна линия' },
                                        { icon: ShieldCheck, text: '15г. Писмена Гаранция' },
                                        { icon: Star, text: '2100+ Доволни клиента' },
                                    ].map(({ icon: Icon, text }) => (
                                        <div key={text} className="flex items-center gap-3">
                                            <Icon className="w-4 h-4 text-[#efc802] shrink-0" />
                                            <span className="text-xs font-black uppercase tracking-widest text-slate-300">{text}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Services quick links */}
                            <div className="bg-slate-50 rounded-[2rem] p-8 border border-slate-100">
                                <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 mb-5">Нашите Услуги</h3>
                                <div className="space-y-2">
                                    {[
                                        { href: '/services/remont-na-pokrivi', label: 'Ремонт на покриви' },
                                        { href: '/services/hidroizolacia', label: 'Хидроизолация' },
                                        { href: '/services/chastichen-remont-na-pokrivi', label: 'Частичен ремонт' },
                                        { href: '/services/novi-pokrivi', label: 'Нови покриви' },
                                        { href: '/services/tenekedjiiski-uslugi', label: 'Тенекеджийски услуги' },
                                        { href: '/services/avariini-remonti', label: 'Аварийни ремонти' },
                                        { href: `/speshen-remont-na-pokrivi/${grad}`, label: `Спешен ремонт в ${city}` },
                                    ].map(({ href, label }) => (
                                        <Link key={href} href={href} className="flex items-center justify-between py-2 border-b border-slate-100 text-sm font-black text-slate-600 hover:text-[#efc802] transition-colors group">
                                            {label}
                                            <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* Other cities */}
                            <div className="bg-slate-50 rounded-[2rem] p-8 border border-slate-100">
                                <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 mb-4">Ремонт в Други Градове</h3>
                                <div className="flex flex-wrap gap-2">
                                    {[
                                        { s: 'софия', n: 'София' }, { s: 'пловдив', n: 'Пловдив' },
                                        { s: 'варна', n: 'Варна' }, { s: 'бургас', n: 'Бургас' },
                                        { s: 'перник', n: 'Перник' }, { s: 'русе', n: 'Русе' },
                                        { s: 'стара-загора', n: 'Стара Загора' }, { s: 'велико-търново', n: 'В. Търново' },
                                    ].map(({ s, n }) => (
                                        <Link key={s} href={`/ремонт-на-покриви-в-${s}`}
                                            className="text-xs font-black uppercase tracking-tight text-slate-600 hover:text-[#efc802] transition-colors bg-white rounded-lg px-3 py-1.5 border border-slate-200 hover:border-[#efc802]">
                                            {n}
                                        </Link>
                                    ))}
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
