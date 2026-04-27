import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Phone, Zap, ShieldCheck, Clock, ArrowLeft, AlertTriangle, CheckCircle2, MapPin } from 'lucide-react';
import type { Metadata } from 'next';

const CITIES: Record<string, string> = {
    'софия': 'София',
    'пловдив': 'Пловдив',
    'варна': 'Варна',
    'бургас': 'Бургас',
    'русе': 'Русе',
    'стара-загора': 'Стара Загора',
    'плевен': 'Плевен',
    'сливен': 'Сливен',
    'добрич': 'Добрич',
    'шумен': 'Шумен',
    'перник': 'Перник',
    'хасково': 'Хасково',
    'ямбол': 'Ямбол',
    'пазарджик': 'Пазарджик',
    'благоевград': 'Благоевград',
    'велико-търново': 'Велико Търново',
    'враца': 'Враца',
    'габрово': 'Габрово',
    'видин': 'Видин',
    'монтана': 'Монтана',
    'кюстендил': 'Кюстендил',
    'кърджали': 'Кърджали',
    'ловеч': 'Ловеч',
    'силистра': 'Силистра',
    'разград': 'Разград',
    'смолян': 'Смолян',
    'търговище': 'Търговище',
    'дупница': 'Дупница',
    'казанлък': 'Казанлък',
    'асеновград': 'Асеновград',
    'димитровград': 'Димитровград',
    'сандански': 'Сандански',
    'самоков': 'Самоков',
    'лом': 'Лом',
    'свищов': 'Свищов',
    'троян': 'Троян',
    'велинград': 'Велинград',
    'ботевград': 'Ботевград',
    'гоце-делчев': 'Гоце Делчев',
    'пещера': 'Пещера',
    'карлово': 'Карлово',
    'свиленград': 'Свиленград',
    'панагюрище': 'Панагюрище',
    'чирпан': 'Чирпан',
    'попово': 'Попово',
    'раковски': 'Раковски',
    'радомир': 'Радомир',
    'първомай': 'Първомай',
    'берковица': 'Берковица',
    'раднево': 'Раднево',
    'поморие': 'Поморие',
    'провадия': 'Провадия',
    'нови-пазар': 'Нови Пазар',
    'червен-бряг': 'Червен Бряг',
    'козлодуй': 'Козлодуй',
    'севлиево': 'Севлиево',
    'мездра': 'Мездра',
    'ихтиман': 'Ихтиман',
    'омуртаг': 'Омуртаг',
    'симитли': 'Симитли',
    'септември': 'Септември',
    'сопот': 'Сопот',
    'кричим': 'Кричим',
    'белослав': 'Белослав',
    'девня': 'Девня',
    'божурище': 'Божурище',
    'костинброд': 'Костинброд',
    'елин-пелин': 'Елин Пелин',
};

function getCityName(grad: string): string | null {
    const decoded = decodeURIComponent(grad).toLowerCase();
    return CITIES[decoded] || null;
}

export async function generateStaticParams() {
    return Object.keys(CITIES).map((city) => ({ grad: city }));
}

export async function generateMetadata({ params }: { params: any }): Promise<Metadata> {
    const { grad } = await params;
    const city = getCityName(grad);
    if (!city) return { title: 'Страницата не е намерена' };

    return {
        title: `Спешен Ремонт на Покриви ${city} – Реакция до 90 мин | Ирис Билд`,
        description: `Спешен ремонт на покриви в ${city} 24/7. Аварии след буря, градушка, теч. Мобилен екип с реакция до 90 минути. Безплатна диагностика. Обадете се: 0892 041 499.`,
        keywords: [`спешен ремонт на покриви ${city}`, `авариен ремонт покрив ${city}`, `теч от покрив ${city}`, `покрив авария ${city}`, `спешен покривен ремонт ${city}`],
        alternates: {
            canonical: `https://pokrivniteremonti.com/speshen-remont-na-pokrivi/${grad}`,
        },
    };
}

export default async function SpeshenRemontCityPage({ params }: { params: any }) {
    const { grad } = await params;
    const city = getCityName(grad);

    if (!city) notFound();

    const baseUrl = 'https://pokrivniteremonti.com';

    const schemaFAQ = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
            { '@type': 'Question', name: `Колко бързо пристигате в ${city}?`, acceptedAnswer: { '@type': 'Answer', text: `Реакцията ни в ${city} е до 90 минути от обаждането при наличен мобилен екип. При масови бури с множество повиквания, приоритизираме по тежест на аварията.` } },
            { '@type': 'Question', name: 'Работите ли в неделя и нощно време?', acceptedAnswer: { '@type': 'Answer', text: 'Да — аварийната линия 0892 041 499 работи 24/7, 365 дни в годината включително официални празници, без допълнителна такса за извънработно време.' } },
            { '@type': 'Question', name: 'Може ли да се ремонтира покрив по време на дъжд?', acceptedAnswer: { '@type': 'Answer', text: 'При активен валеж извършваме временно запечатване с аварийни самозалепващи ленти. Трайното заваряване на мембрана изисква суха повърхност и следва в рамките на 24-48 часа.' } },
            { '@type': 'Question', name: 'Издавате ли гаранция при спешен ремонт?', acceptedAnswer: { '@type': 'Answer', text: 'Да — всеки трайно извършен ремонт е придружен с писмена гаранция. При временно запечатване издаваме документ за обхвата на работата и планирания трайен ремонт.' } },
            { '@type': 'Question', name: `Каква е цената на спешен ремонт в ${city}?`, acceptedAnswer: { '@type': 'Answer', text: `Аварийно посещение и диагностика: 80–150 лв. Временно запечатване до 5 кв.м: 200–400 лв. Трайно запечатване с мембрана: от 500 лв.` } },
        ],
    };

    const schemaBreadcrumb = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Начало', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Спешен Ремонт на Покриви', item: `${baseUrl}/speshen-remont-na-pokrivi` },
            { '@type': 'ListItem', position: 3, name: `Спешен Ремонт ${city}`, item: `${baseUrl}/speshen-remont-na-pokrivi/${grad}` },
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
            name: `Спешен ремонт на покриви ${city}`,
        },
    };

    return (
        <div className="min-h-screen bg-white">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFAQ) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaBreadcrumb) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaLocalBusiness) }} />
            <Header />

            {/* Hero */}
            <div className="pt-28 sm:pt-32 pb-16 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/10 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#efc802]/10 rounded-full blur-[80px]"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <Link href="/speshen-remont-na-pokrivi" className="inline-flex items-center gap-2 text-slate-400 font-black text-xs uppercase tracking-widest hover:text-[#efc802] mb-10 transition-colors">
                        <ArrowLeft className="w-4 h-4" /> Всички градове
                    </Link>
                    <div className="max-w-4xl">
                        <span className="inline-flex items-center gap-2 bg-red-500/20 px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase text-red-400 mb-6">
                            <Zap className="w-3 h-3" /> 24/7 Аварийна реакция
                        </span>
                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-6 leading-tight">
                            Спешен Ремонт<br />
                            на Покриви<br />
                            <span className="text-[#efc802]">{city}</span>
                        </h1>
                        <p className="text-slate-300 text-lg sm:text-xl font-medium max-w-2xl leading-relaxed mb-10">
                            Аварийна реакция при теч, буря или градушка в {city} – до 90 минути. Мобилни екипи с пълно оборудване, готови 24/7.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a href="tel:+359892041499" className="inline-flex items-center justify-center gap-3 bg-red-500 text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-red-600 transition-all shadow-2xl shadow-red-500/30">
                                <Phone className="w-6 h-6" /> 0892 041 499
                            </a>
                            <Link href="/kontakti" className="inline-flex items-center justify-center gap-3 bg-[#efc802] text-black px-10 py-5 rounded-2xl font-black text-xl hover:scale-105 transition-all">
                                БЕЗПЛАТЕН ОГЛЕД
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Emergency alert bar */}
            <div className="bg-red-500 py-4">
                <div className="container mx-auto px-4 flex flex-wrap items-center justify-center gap-6 text-white text-xs font-black uppercase tracking-widest">
                    <span className="flex items-center gap-2"><AlertTriangle className="w-4 h-4" /> Активен теч?</span>
                    <span className="flex items-center gap-2"><AlertTriangle className="w-4 h-4" /> Откъсната ламарина?</span>
                    <span className="flex items-center gap-2"><AlertTriangle className="w-4 h-4" /> Пропадащ таван?</span>
                    <a href="tel:+359892041499" className="bg-white text-red-500 px-6 py-2 rounded-full font-black hover:bg-slate-100 transition-all">
                        ОБАДЕТЕ СЕ СЕГА: 0892 041 499
                    </a>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    <div className="lg:col-span-8">

                        {/* Intro */}
                        <p className="text-xl font-bold text-slate-900 mb-8 leading-relaxed">
                            <strong>Спешният ремонт на покриви в {city}</strong> е услуга, при която всяка минута има значение. Ирис Билд Инженеринг разполага с постоянно дежурни мобилни екипи, оборудвани за всякакъв тип покривна авария – от откъснати керемиди след бурен вятър до масови пробиви след градушка. Реакцията ни в {city} е до 90 минути от обаждането.
                        </p>

                        {/* When to call */}
                        <div className="bg-red-50 border border-red-200 rounded-[2rem] p-8 mb-12">
                            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-6 flex items-center gap-3">
                                <AlertTriangle className="w-7 h-7 text-red-500" /> Кога да се обадите ВЕДНАГА
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {[
                                    'Активно капене при дъжд',
                                    'Откъсната ламарина или керемиди',
                                    'Пропадащ таван или набъбнала мазилка',
                                    'Теч в близост до ел. инсталация',
                                    'Паднал комин или антена',
                                    'Видима дупка в покривното покритие',
                                ].map((item) => (
                                    <div key={item} className="flex items-center gap-3 bg-white rounded-xl p-3 border border-red-100">
                                        <AlertTriangle className="w-4 h-4 text-red-500 shrink-0" />
                                        <span className="text-sm font-bold text-slate-800">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* What we do */}
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">
                            Спешни Ремонти в {city}: Какво Отстраняваме
                        </h2>
                        <p className="text-slate-600 mb-6 leading-relaxed">
                            Аварийният екип на Ирис Билд пристига в {city} с оборудване за всеки тип покривна авария. За разлика от обикновените майстори, нашите специалисти идват подготвени — без да се налага второ посещение за материали.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                            {[
                                { title: 'Щети след буря', desc: `Буреносните ветрове в региона на ${city} могат да откъснат керемиди, ламарини и бордови детайли. Аварийно брезентиране и трайно запечатване в рамките на часове.` },
                                { title: 'Щети след градушка', desc: `Градушката причинява точкови пробиви по цялата покривна площ. Извършваме термографска диагностика за невидими микропукнатини, преди да запечатаме всяка засегната зона в ${city}.` },
                                { title: 'Активен теч от покрива', desc: `Локализираме пробива с инфрачервена камера и го запечатваме незабавно. При нужда работим с аварийни самозалепващи ленти дори при активен валеж.` },
                                { title: 'Теч около комин', desc: `Тенекеджийските детайли около комина са най-честата причина за локализирани аварии в ${city}. Подменяме проблемните елементи с пластизолна ламарина с 50-годишна устойчивост.` },
                                { title: 'Пробита хидроизолация', desc: `При плоски покриви в ${city}, заваряваме нова SBS мембрана с минимум 15 см застъпване. Всяка заварка се проверява с тест-нож.` },
                                { title: 'Зимни повреди', desc: `Замръзналата вода разширява микропукнатините до пълни пробиви. При зимни аварии в ${city} използваме специални материали, работещи при минусови температури.` },
                            ].map(({ title, desc }) => (
                                <div key={title} className="bg-slate-50 rounded-[1.5rem] p-6 border border-slate-100">
                                    <CheckCircle2 className="w-6 h-6 text-[#efc802] mb-3" />
                                    <h3 className="text-base font-black text-slate-900 uppercase tracking-tight mb-2">{title}</h3>
                                    <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                                </div>
                            ))}
                        </div>

                        {/* Process */}
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">
                            Как Работи Аварийната Услуга в {city}
                        </h2>
                        <div className="space-y-4 mb-12">
                            {[
                                { step: '01', title: 'Обаждате се на 0892 041 499', desc: `Дежурен инженер приема обаждането и прави бърза телефонна оценка на ситуацията в ${city}. Задаваме 5 диагностични въпроса за точна преценка на тежестта.` },
                                { step: '02', title: 'Екипът тръгва незабавно', desc: `Мобилният екип за ${city} тръгва с пълно аварийно оборудване — мембрани, керемиди, тенекеджийски материали, термокамера и горелка.` },
                                { step: '03', title: 'Диагностика на място', desc: 'Термографски анализ за точно локализиране на пробива. Не разкриваме повече от необходимото — пестим материали и Вашето имущество.' },
                                { step: '04', title: 'Ремонт + Документация', desc: 'Запечатваме аварията трайно или временно (при лоши атмосферни условия). Издаваме технически доклад и гаранция на място.' },
                            ].map(({ step, title, desc }) => (
                                <div key={step} className="flex gap-6 bg-slate-50 rounded-[1.5rem] p-6 border border-slate-100">
                                    <div className="w-12 h-12 bg-[#efc802] rounded-xl flex items-center justify-center text-lg font-black text-black shrink-0">{step}</div>
                                    <div>
                                        <h3 className="font-black text-slate-900 uppercase tracking-tight mb-2">{title}</h3>
                                        <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Before team arrives */}
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">
                            Какво да Направите Преди Пристигането ни в {city}
                        </h2>
                        <p className="text-slate-600 mb-6 leading-relaxed">
                            Правилните действия в първите 30 минути намаляват щетите с до 60%. Ето приоритетния списък:
                        </p>
                        <ul className="space-y-3 mb-12">
                            {[
                                'Преместете мебели, електроника и ценности далеч от зоната на теча.',
                                'Поставете кофи под активния теч и разстелете найлон или кърпи.',
                                'Ако водата капе върху електрически контакти — изключете токозахранването от таблото.',
                                'Снимайте всичко — тавана, откъснатите елементи, петната на пода. Нужно е за застраховката.',
                                'При набъбнала тавана — пробийте малък отвор с отвертка за контролирано изтичане (предотвратява пълен колапс).',
                                'Не стъпвайте на покрива при дъжд, вятър или лед — изчакайте нашия екип.',
                            ].map((item) => (
                                <li key={item} className="flex items-start gap-3 bg-slate-50 rounded-xl p-4 border border-slate-100">
                                    <CheckCircle2 className="w-5 h-5 text-[#efc802] shrink-0 mt-0.5" />
                                    <span className="text-slate-700 text-sm font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>

                        {/* Insurance */}
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">
                            Застраховане и Обезщетение в {city}
                        </h2>
                        <p className="text-slate-600 mb-6 leading-relaxed">
                            Повечето имотни застраховки покриват аварийни покривни ремонти при природни бедствия. Ирис Билд издава официална <strong>техническа констатация</strong>, приемана от всички застрахователни компании в България. Документът описва причините за аварията, обхвата на щетите и стойността на ремонта — ключова основа за Вашия иск.
                        </p>
                        <div className="bg-[#efc802]/10 border border-[#efc802]/30 rounded-[1.5rem] p-6 mb-12">
                            <p className="text-slate-800 font-bold text-sm leading-relaxed">
                                <strong className="text-slate-900">Важно:</strong> Уведомете застрахователя в рамките на 24 часа от аварията и не отстранявайте повредените елементи преди огледа на оценителя. Нашият екип ще Ви съдейства с цялата документация.
                            </p>
                        </div>

                        {/* FAQ */}
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">
                            Често Задавани Въпроси – Спешен Ремонт {city}
                        </h2>
                        <div className="space-y-6 mb-12">
                            {[
                                {
                                    q: `Колко бързо пристигате в ${city}?`,
                                    a: `Реакцията ни в ${city} е до 90 минути от обаждането при наличен мобилен екип. При масови бури с множество повиквания, приоритизираме по тежест на аварията.`,
                                },
                                {
                                    q: 'Работите ли в неделя и нощно време?',
                                    a: 'Да — аварийната линия 0892 041 499 работи 24/7, 365 дни в годината включително официални празници, без допълнителна такса за извънработно време.',
                                },
                                {
                                    q: 'Може ли да се ремонтира покрив по време на дъжд?',
                                    a: 'При активен валеж извършваме временно запечатване с аварийни самозалепващи ленти или бутилируема хидроизолация. Трайното заваряване на мембрана изисква суха повърхност и следва в рамките на 24-48 часа.',
                                },
                                {
                                    q: 'Издавате ли гаранция при спешен ремонт?',
                                    a: 'Да — всеки трайно извършен ремонт е придружен с писмена гаранция. При временно запечатване издаваме документ за обхвата на работата и планирания трайен ремонт.',
                                },
                                {
                                    q: `Каква е цената на спешен ремонт в ${city}?`,
                                    a: `Цената зависи от вида и обхвата на аварията. Аварийно посещение и диагностика: 80–150 лв. Временно запечатване до 5 кв.м: 200–400 лв. Трайно запечатване с мембрана: от 500 лв. Вижте пълните ни цени на /ceni.`,
                                },
                            ].map(({ q, a }) => (
                                <div key={q} className="bg-slate-50 rounded-[1.5rem] p-6 border border-slate-100">
                                    <h3 className="font-black text-slate-900 mb-3">{q}</h3>
                                    <p className="text-slate-500 text-sm leading-relaxed">{a}</p>
                                </div>
                            ))}
                        </div>

                        {/* Related links */}
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">
                            Свързани Услуги
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                { href: '/services/remont-na-pokrivi', label: 'Пълен ремонт на покриви' },
                                { href: '/services/chastichen-remont-na-pokrivi', label: 'Частичен ремонт на покриви' },
                                { href: '/services/hidroizolacia', label: 'Хидроизолация на покриви' },
                                { href: '/services/avariini-remonti', label: 'Аварийни ремонти (услуга)' },
                                { href: '/blog/speshen-remont-na-pokrivi-avariya-2026', label: 'Ръководство: Спешен ремонт 2026' },
                                { href: '/blog/kak-da-sprem-tech-ot-pokriva-vremenno-i-traino', label: 'Как да спрем теч временно' },
                            ].map(({ href, label }) => (
                                <Link key={href} href={href} className="flex items-center gap-3 bg-slate-50 hover:bg-[#efc802] rounded-xl p-4 border border-slate-100 hover:border-[#efc802] transition-all group">
                                    <MapPin className="w-4 h-4 text-[#efc802] group-hover:text-black shrink-0 transition-colors" />
                                    <span className="text-sm font-black text-slate-800 group-hover:text-black uppercase tracking-tight">{label}</span>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-4">
                        <div className="sticky top-32 space-y-6">
                            {/* CTA box */}
                            <div className="bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden">
                                <div className="absolute bottom-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-3xl"></div>
                                <Zap className="w-8 h-8 text-red-400 mb-4" />
                                <h3 className="text-xl font-black uppercase tracking-tighter text-[#efc802] mb-3">Авария сега?</h3>
                                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                                    Не изчаквайте. Обадете се незабавно на аварийната ни линия за {city}.
                                </p>
                                <a href="tel:+359892041499" className="flex items-center justify-center gap-3 bg-red-500 text-white px-6 py-4 rounded-xl font-black text-lg hover:bg-red-600 transition-all w-full mb-3">
                                    <Phone className="w-5 h-5" /> 0892 041 499
                                </a>
                                <Link href="/kontakti" className="flex items-center justify-center gap-3 bg-white/10 text-white px-6 py-3 rounded-xl font-black text-sm hover:bg-white/20 transition-all w-full">
                                    ОНЛАЙН ЗАЯВКА
                                </Link>
                                <div className="mt-6 pt-6 border-t border-white/10 space-y-3">
                                    {[
                                        { icon: Clock, text: '24/7 – 365 дни' },
                                        { icon: Zap, text: 'До 90 мин. реакция' },
                                        { icon: ShieldCheck, text: '15г. Писмена Гаранция' },
                                    ].map(({ icon: Icon, text }) => (
                                        <div key={text} className="flex items-center gap-3">
                                            <Icon className="w-4 h-4 text-[#efc802] shrink-0" />
                                            <span className="text-xs font-black uppercase tracking-widest text-slate-300">{text}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Other cities */}
                            <div className="bg-slate-50 rounded-[2rem] p-8 border border-slate-100">
                                <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 mb-4">Спешен Ремонт в Други Градове</h3>
                                <div className="flex flex-wrap gap-2">
                                    {['Sofia', 'Пловдив', 'Варна', 'Бургас', 'Перник', 'Русе', 'Плевен', 'Сливен'].map((c) => {
                                        const slugMap: Record<string, string> = {
                                            'Sofia': 'софия', 'Пловдив': 'пловдив', 'Варна': 'варна', 'Бургас': 'бургас',
                                            'Перник': 'перник', 'Русе': 'русе', 'Плевен': 'плевен', 'Сливен': 'сливен'
                                        };
                                        const displayName = c === 'Sofia' ? 'София' : c;
                                        return (
                                            <Link key={c} href={`/speshen-remont-na-pokrivi/${slugMap[c]}`}
                                                className="text-xs font-black uppercase tracking-widest text-slate-600 hover:text-[#efc802] transition-colors bg-white rounded-lg px-3 py-1.5 border border-slate-200 hover:border-[#efc802]">
                                                {displayName}
                                            </Link>
                                        );
                                    })}
                                </div>
                                <Link href="/speshen-remont-na-pokrivi" className="mt-4 text-xs font-black uppercase tracking-widest text-[#efc802] hover:underline flex items-center gap-1">
                                    Всички градове <MapPin className="w-3 h-3" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}
