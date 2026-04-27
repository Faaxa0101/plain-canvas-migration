import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Phone, CheckCircle2, ShieldCheck, ArrowRight, MapPin, Clock, Search, Wrench, AlertTriangle, ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';

const PREFIX = 'частичен-ремонт-на-покриви-';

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
    const citySlug = decoded.startsWith(PREFIX) ? decoded.replace(PREFIX, '') : decoded;
    return CITIES[citySlug] || null;
}

export async function generateStaticParams() {
    return Object.keys(CITIES).map((city) => ({
        grad: `частичен-ремонт-на-покриви-${city}`,
    }));
}

export async function generateMetadata({ params }: { params: any }): Promise<Metadata> {
    const { grad } = await params;
    const city = getCity(grad);
    if (!city) return { title: 'Страницата не е намерена' };

    return {
        title: `Частичен ремонт на покриви ${city} – Диагностика и Цени 2026 | Ирис Билд`,
        description: `Частичен ремонт на покриви в ${city}. Термографска диагностика, точно локализиране на течове, локална интервенция без ненужно разкриване. Безплатен оглед. 0892 041 499.`,
        keywords: [
            `частичен ремонт на покриви ${city}`,
            `кърпене на покрив ${city}`,
            `теч от покрив ${city}`,
            `локален ремонт покрив ${city}`,
            `частичен покривен ремонт ${city} цени`,
        ],
        alternates: {
            canonical: `https://pokrivniteremonti.com/services/chastichen-remont-na-pokrivi/${grad}`,
        },
    };
}

export default async function ChastichenRemontCityPage({ params }: { params: any }) {
    const { grad } = await params;
    const city = getCity(grad);
    if (!city) notFound();

    const baseUrl = 'https://pokrivniteremonti.com';

    const schemaFAQ = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
            { '@type': 'Question', name: `Колко трае частичен ремонт на покрив в ${city}?`, acceptedAnswer: { '@type': 'Answer', text: `При правилно изпълнение с качествени материали, частичният ремонт трае колкото останалата покривна система. Нашата 10-годишна гаранция за ремонтираната зона е реална, не формална.` } },
            { '@type': 'Question', name: 'Как ще разберете откъде тече точно?', acceptedAnswer: { '@type': 'Answer', text: 'С инфрачервена термокамера. Влажните зони имат различна температура от сухите и се виждат ясно на термографския образ — дори при нямате активен теч в момента на огледа.' } },
            { '@type': 'Question', name: `Може ли частичен ремонт да се направи без скеле в ${city}?`, acceptedAnswer: { '@type': 'Answer', text: 'При повечето еднофамилни къщи и ниски блокове — да, с стълба. При сгради над 3 етажа обикновено е необходима кранова кошница или скеле. Уточняваме при огледа.' } },
            { '@type': 'Question', name: 'Кога частичният ремонт не е достатъчен?', acceptedAnswer: { '@type': 'Answer', text: 'Когато повече от 35–40% от покрива е компрометиран, покривът е кърпен многократно на едно място, или гредоредът е засегнат от гниене. В тези случаи препоръчваме пълна подмяна.' } },
            { '@type': 'Question', name: `Покрива застраховката частичен ремонт в ${city}?`, acceptedAnswer: { '@type': 'Answer', text: 'При доказано природно събитие (буря, градушка) — да. Ирис Билд издава официална техническа констатация, приемана от всички застрахователи в България.' } },
        ],
    };

    const schemaBreadcrumb = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Начало', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Услуги', item: `${baseUrl}/services` },
            { '@type': 'ListItem', position: 3, name: 'Частичен Ремонт на Покриви', item: `${baseUrl}/services/chastichen-remont-na-pokrivi` },
            { '@type': 'ListItem', position: 4, name: `Частичен Ремонт ${city}`, item: `${baseUrl}/services/chastichen-remont-na-pokrivi/${grad}` },
        ],
    };

    const schemaLocalBusiness = {
        '@context': 'https://schema.org',
        '@type': 'RoofingContractor',
        name: 'Ирис Билд Инженеринг',
        telephone: '+359892041499',
        url: baseUrl,
        areaServed: { '@type': 'City', name: city, '@id': `https://www.wikidata.org/wiki/Q${city}` },
        priceRange: '$$',
        openingHours: 'Mo-Su 00:00-24:00',
        hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: `Частичен ремонт на покриви ${city}`,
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
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#efc802]/5 rounded-full blur-[140px] translate-x-1/3 -translate-y-1/3 pointer-events-none" />
                <div className="container mx-auto px-4 relative z-10">
                    <Link href="/services/chastichen-remont-na-pokrivi" className="inline-flex items-center gap-2 text-slate-400 font-black text-xs uppercase tracking-widest hover:text-[#efc802] mb-10 transition-colors">
                        <ArrowLeft className="w-4 h-4" /> Частичен ремонт
                    </Link>
                    <div className="max-w-4xl">
                        <div className="flex flex-wrap items-center gap-3 mb-8">
                            <span className="bg-[#efc802] text-black px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Частичен Ремонт</span>
                            <span className="flex items-center gap-1.5 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                                <MapPin className="w-3 h-3 text-[#efc802]" /> {city}
                            </span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-6 leading-[1.05]">
                            Частичен<br />Ремонт на<br />Покриви<br />
                            <span className="text-[#efc802]">{city}</span>
                        </h1>
                        <p className="text-slate-300 text-lg sm:text-xl font-medium max-w-2xl leading-relaxed mb-10">
                            Точна диагностика с термокамера, локална интервенция само там, където е необходимо. Спестете до 70% спрямо пълна подмяна на покрива в {city}.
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
                            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#efc802]" /> Термографска Диагностика</span>
                            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#efc802]" /> Без Излишно Разкриване</span>
                            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#efc802]" /> 10г. Гаранция</span>
                            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#efc802]" /> Безплатен Оглед</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    <div className="lg:col-span-8 space-y-16">

                        {/* Intro */}
                        <div>
                            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-6 border-l-8 border-[#efc802] pl-6">
                                Какво е частичен ремонт на покрив в {city}?
                            </h2>
                            <p className="text-slate-600 leading-relaxed mb-4">
                                <strong>Частичният ремонт на покрив в {city}</strong> е целенасочена интервенция само в засегнатата зона — без да се разкрива и подменя цялата покривна конструкция. При правилна диагностика, това решение спестява между 50% и 70% от разходите за пълна подмяна и е технически обоснован избор, когато по-голямата част от покрива е в добро состояние.
                            </p>
                            <p className="text-slate-600 leading-relaxed mb-4">
                                Ключовото условие за успешен частичен ремонт е <strong>точната локализация на пробива</strong>. В Ирис Билд Инженеринг използваме инфрачервена термокамера, която картографира влажните зони под покривното покритие — дори когато течът не е видим с просто око. Водата пътува по конструктивните елементи и може да изтече на метри от действителния пробив.
                            </p>
                            <p className="text-slate-600 leading-relaxed">
                                Ирис Билд работи в {city} и региона с постоянни мобилни екипи. Предлагаме безплатен оглед до 24 часа и писмена оценка — дали частичният ремонт е достатъчен или е по-изгоден пълен <a href="/services/remont-na-pokrivi" className="text-[#efc802] font-black underline">ремонт на покрив</a>.
                            </p>
                        </div>

                        {/* When partial is right */}
                        <div>
                            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-6 border-l-8 border-[#efc802] pl-6">
                                Кога е подходящ частичен ремонт в {city}?
                            </h2>
                            <p className="text-slate-600 leading-relaxed mb-6">
                                Не всеки покрив се нуждае от пълна подмяна. Частичният ремонт е правилният избор в {city} при следните условия:
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                                {[
                                    { ok: true, text: 'Покривът е по-млад от 15–20 години' },
                                    { ok: true, text: 'Повредата е ясно локализирана на под 25% от площта' },
                                    { ok: true, text: 'Незасегнатата хидроизолация е в добро состояние' },
                                    { ok: true, text: 'Гредоредът не показва признаци на гниене' },
                                    { ok: false, text: 'Покривът е кърпен повече от 2 пъти на едно място' },
                                    { ok: false, text: 'Над 40% от повърхността е компрометирана' },
                                ].map(({ ok, text }) => (
                                    <div key={text} className={`flex items-center gap-3 rounded-xl p-4 border ${ok ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
                                        <span className={`text-lg font-black ${ok ? 'text-green-500' : 'text-red-500'}`}>{ok ? '✓' : '✗'}</span>
                                        <span className="text-sm font-bold text-slate-800">{text}</span>
                                    </div>
                                ))}
                            </div>
                            <p className="text-slate-600 leading-relaxed">
                                При съмнение нашият инженер прави безплатна оценка на място в {city} и Ви дава честен писмен отговор — частичен ремонт, поетапна интервенция или пълна подмяна.
                            </p>
                        </div>

                        {/* Diagnostic process */}
                        <div>
                            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-6 border-l-8 border-[#efc802] pl-6">
                                Диагностичният протокол на Ирис Билд в {city}
                            </h2>
                            <p className="text-slate-600 leading-relaxed mb-6">
                                Преди да разкрием и кв.м покрив в {city}, извършваме 5-стъпков диагностичен протокол. Само след него определяме точния обхват и цена на частичния ремонт.
                            </p>
                            <div className="space-y-4">
                                {[
                                    { icon: Search, step: '01', title: 'Термографски анализ', body: `Инфрачервената камера засича температурните разлики между сухи и влажни зони под покривното покритие в ${city}. Водата задържа топлина различно — така картографираме точния пробив без сондиране.` },
                                    { icon: Wrench, step: '02', title: 'Визуална инспекция', body: 'Проверяваме всички видими елементи — керемиди, ламарини около комина, хорзунки, водосточни детайли. Документираме с видео и снимки.' },
                                    { icon: Search, step: '03', title: 'Ендоскопия на гредоред', body: 'При индикации за влага близо до дървената конструкция, проверяваме за гниене или плесен с ендоскопска камера — без разкриване на таванската плоча.' },
                                    { icon: AlertTriangle, step: '04', title: 'Оценка на незасегнатите зони', body: `Проверяваме степента на стареене на хидроизолацията в незасегнатите части, за да преценим дали частичният ремонт е дългосрочно решение за ${city} или предстои по-голяма интервенция.` },
                                    { icon: CheckCircle2, step: '05', title: 'Писмен доклад и оферта', body: 'Получавате документ с: карта на засегнатите зони, препоръка за вид ремонт, спецификация на материалите и фиксирана цена.' },
                                ].map(({ icon: Icon, step, title, body }) => (
                                    <div key={step} className="flex gap-5 bg-slate-50 rounded-[1.5rem] p-6 border border-slate-100">
                                        <div className="w-10 h-10 bg-[#efc802] rounded-xl flex items-center justify-center font-black text-black text-sm shrink-0">{step}</div>
                                        <div>
                                            <div className="flex items-center gap-2 mb-2">
                                                <Icon className="w-4 h-4 text-[#efc802]" />
                                                <h3 className="font-black text-slate-900 uppercase tracking-tight text-sm">{title}</h3>
                                            </div>
                                            <p className="text-slate-500 text-sm leading-relaxed">{body}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Types of partial repair */}
                        <div>
                            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-6 border-l-8 border-[#efc802] pl-6">
                                Видове частичен ремонт на покриви в {city}
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {[
                                    { title: 'Подмяна на керемиди', desc: `При счупени или липсващи керемиди в ${city} подменяме само засегнатите елементи с идентичен модел. Проверяваме съседните за надигане или пукнатини.` },
                                    { title: 'Кърпеж на хидроизолация', desc: `Разкриване на засегнатата зона, почистване до здрав слой, праймиране и заваряване на нова SBS мембрана с 15 см застъпване. Всяка заварка се тества.` },
                                    { title: 'Ремонт около комин', desc: `Тенекеджийски детайли около комина са най-честата причина за локализирани течове. Изработваме нови по мярка с пластизолна ламарина.` },
                                    { title: 'Подмяна на хорзунки', desc: `Ламаринените хорзунки по скатовете се деформират след 15–20 години. Подменяме засегнатите участъци с полимерно покрита стомана.` },
                                    { title: 'Ремонт около Velux прозорец', desc: `Неправилният монтаж или стареенето на уплътнителите причинява теч. Подменяме целия обрамчващ детайл с оригинален Velux комплект.` },
                                    { title: 'Запечатване на пукнатини', desc: `При плоски покриви — запечатване на стари фуги и микропукнатини с течна полиуретанова хидроизолация. Удължава живота с 5–8 години.` },
                                ].map(({ title, desc }) => (
                                    <div key={title} className="bg-slate-50 rounded-[1.5rem] p-6 border border-slate-100">
                                        <CheckCircle2 className="w-6 h-6 text-[#efc802] mb-3" />
                                        <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight mb-2">{title}</h3>
                                        <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Pricing */}
                        <div>
                            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-6 border-l-8 border-[#efc802] pl-6">
                                Цени за частичен ремонт на покриви в {city} – 2026
                            </h2>
                            <p className="text-slate-600 leading-relaxed mb-6">
                                Частичният ремонт се таксува по вид работа, не по кв.м на целия покрив. Ето ориентировъчните стойности за {city} през 2026 г.
                            </p>
                            <div className="overflow-hidden rounded-[1.5rem] border border-slate-200 mb-4">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="bg-slate-900 text-white">
                                            <th className="text-left px-6 py-4 font-black uppercase tracking-widest text-xs">Вид интервенция</th>
                                            <th className="text-right px-6 py-4 font-black uppercase tracking-widest text-xs">Ориентировъчна цена</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[
                                            { work: 'Подмяна на до 10 керемиди', price: '80 – 200 лв.' },
                                            { work: 'Частичен ремонт хидроизолация до 5 кв.м', price: '250 – 450 лв.' },
                                            { work: 'Частичен ремонт хидроизолация до 10 кв.м', price: '400 – 700 лв.' },
                                            { work: 'Ремонт около комин', price: '350 – 700 лв.' },
                                            { work: 'Подмяна на хорзунка (на мл.)', price: '80 – 160 лв./мл' },
                                            { work: 'Ремонт около Velux прозорец', price: '250 – 450 лв.' },
                                            { work: 'Течна хидроизолация на 10 кв.м', price: '400 – 700 лв.' },
                                        ].map(({ work, price }, i) => (
                                            <tr key={work} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                                                <td className="px-6 py-4 text-slate-700 font-medium">{work}</td>
                                                <td className="px-6 py-4 text-right font-black text-slate-900">{price}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <p className="text-slate-500 text-xs">* Цените включват материали и труд. Не включват скеле при необходимост (15–25 лв./кв.м фасада). <a href="/ceni" className="text-[#efc802] font-black underline">Вижте пълните цени</a>.</p>
                        </div>

                        {/* Guarantee */}
                        <div className="bg-slate-900 rounded-[2rem] p-10 text-white">
                            <ShieldCheck className="w-10 h-10 text-[#efc802] mb-4" />
                            <h2 className="text-2xl font-black uppercase tracking-tighter text-[#efc802] mb-4">
                                Гаранция при частичен ремонт в {city}
                            </h2>
                            <p className="text-slate-300 leading-relaxed mb-6">
                                Всеки частичен ремонт от Ирис Билд в {city} е придружен с <strong className="text-white">10-годишна писмена гаранция</strong> за ремонтираната зона. Документът описва точно: засегнатите зони, вложените материали и условията за покритие. При рекламация реагираме до 48 часа.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                {[
                                    { label: '10г. Гаранция', sub: 'за ремонтираната зона' },
                                    { label: 'Писмен документ', sub: 'с конкретни условия' },
                                    { label: '48ч. Реакция', sub: 'при рекламация' },
                                ].map(({ label, sub }) => (
                                    <div key={label} className="bg-white/10 rounded-xl p-4 text-center">
                                        <p className="font-black text-[#efc802] text-lg">{label}</p>
                                        <p className="text-slate-400 text-xs mt-1">{sub}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* FAQ */}
                        <div>
                            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-8 border-l-8 border-[#efc802] pl-6">
                                Въпроси и отговори – Частичен ремонт {city}
                            </h2>
                            <div className="space-y-4">
                                {[
                                    {
                                        q: `Колко трае частичен ремонт на покрив в ${city}?`,
                                        a: `При правилно изпълнение с качествени материали, частичният ремонт трае колкото останалата покривна система — или повече. Нашата 10-годишна гаранция за ремонтираната зона е реална, не формална.`,
                                    },
                                    {
                                        q: 'Как ще разберете откъде тече точно?',
                                        a: 'С инфрачервена термокамера. Влажните зони имат различна температура от сухите и се виждат ясно на термографския образ — дори при нямате активен теч в момента на огледа.',
                                    },
                                    {
                                        q: `Може ли частичен ремонт да се направи без скеле в ${city}?`,
                                        a: 'При повечето еднофамилни къщи и ниски блокове — да, с стълба. При сгради над 3 етажа обикновено е необходима кранова кошница или скеле. Уточняваме при огледа.',
                                    },
                                    {
                                        q: 'Кога частичният ремонт не е достатъчен?',
                                        a: 'Когато: повече от 35–40% от покрива е компрометиран, покривът е кърпен многократно на едно място, или гредоредът е засегнат от гниене. В тези случаи честно препоръчваме пълна подмяна.',
                                    },
                                    {
                                        q: `Покрива застраховката частичен ремонт в ${city}?`,
                                        a: 'При доказано природно събитие (буря, градушка) — да. Ирис Билд издава официална техническа констатация, приемана от всички застрахователи в България.',
                                    },
                                ].map(({ q, a }) => (
                                    <div key={q} className="bg-slate-50 rounded-[1.5rem] p-6 border border-slate-100">
                                        <h3 className="font-black text-slate-900 mb-2">{q}</h3>
                                        <p className="text-slate-500 text-sm leading-relaxed">{a}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Related */}
                        <div>
                            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-6 border-l-8 border-[#efc802] pl-6">
                                Свързани услуги и статии
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {[
                                    { href: '/services/remont-na-pokrivi', label: 'Пълен ремонт на покриви' },
                                    { href: '/services/hidroizolacia', label: 'Хидроизолация на покриви' },
                                    { href: `/speshen-remont-na-pokrivi/${grad.replace(PREFIX, '')}`, label: `Спешен ремонт в ${city}` },
                                    { href: `/ремонт-на-покриви-в-${grad.replace(PREFIX, '')}`, label: `Ремонт на покриви в ${city}` },
                                    { href: '/blog/chastichen-remont-na-pokrivi-saveti-i-tehnologii-2026', label: '10 съвета за частичен ремонт' },
                                    { href: '/blog/kak-da-sprem-tech-ot-pokriva-vremenno-i-traino', label: 'Как да спрем теч от покрива' },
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
                            <div className="bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden">
                                <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#efc802]/10 rounded-full blur-3xl" />
                                <ShieldCheck className="w-8 h-8 text-[#efc802] mb-4" />
                                <h3 className="text-xl font-black uppercase tracking-tighter text-[#efc802] mb-3">
                                    Безплатен Оглед в {city}
                                </h3>
                                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                                    Термографска диагностика и писмена оценка. Инженер пристига до 24 часа.
                                </p>
                                <a href="tel:+359892041499" className="flex items-center justify-center gap-3 bg-[#efc802] text-black px-6 py-4 rounded-xl font-black text-lg hover:scale-105 transition-all w-full mb-3">
                                    <Phone className="w-5 h-5" /> 0892 041 499
                                </a>
                                <Link href="/kontakti" className="flex items-center justify-center gap-3 bg-white/10 text-white px-6 py-3 rounded-xl font-black text-sm hover:bg-white/20 transition-all w-full">
                                    ОНЛАЙН ЗАЯВКА
                                </Link>
                                <div className="mt-6 pt-6 border-t border-white/10 space-y-3">
                                    {[
                                        { icon: Clock, text: 'Оглед до 24 часа' },
                                        { icon: ShieldCheck, text: '10г. Гаранция' },
                                        { icon: Search, text: 'Термографска диагностика' },
                                    ].map(({ icon: Icon, text }) => (
                                        <div key={text} className="flex items-center gap-3">
                                            <Icon className="w-4 h-4 text-[#efc802] shrink-0" />
                                            <span className="text-xs font-black uppercase tracking-widest text-slate-300">{text}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-slate-50 rounded-[2rem] p-8 border border-slate-100">
                                <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 mb-4">Частичен Ремонт в Други Градове</h3>
                                <div className="flex flex-wrap gap-2">
                                    {[
                                        { s: 'частичен-ремонт-на-покриви-софия', n: 'София' },
                                        { s: 'частичен-ремонт-на-покриви-пловдив', n: 'Пловдив' },
                                        { s: 'частичен-ремонт-на-покриви-варна', n: 'Варна' },
                                        { s: 'частичен-ремонт-на-покриви-бургас', n: 'Бургас' },
                                        { s: 'частичен-ремонт-на-покриви-перник', n: 'Перник' },
                                        { s: 'частичен-ремонт-на-покриви-русе', n: 'Русе' },
                                    ].map(({ s, n }) => (
                                        <Link key={s} href={`/services/chastichen-remont-na-pokrivi/${s}`}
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
