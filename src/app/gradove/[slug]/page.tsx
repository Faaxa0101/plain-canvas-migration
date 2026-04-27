
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Phone, CheckCircle2, ShieldCheck, Zap, ArrowRight, MapPin, Award, Clock, Waves, Wind, Anchor, Building2, HardHat, Ruler, ThermometerSun, Sun, Droplets, Factory, CloudRain, Ship, Hammer, Construction, Mountain } from 'lucide-react';
import type { Metadata } from 'next';

const PREFIX = "ремонт-на-покриви-";

const CITIES_DATA: Record<string, string> = {
    "софия": "София", "пловдив": "Пловдив", "варна": "Варна", "бургас": "Бургас", "русе": "Русе",
    "стара-загора": "Стара Загора", "плевен": "Плевен", "сливен": "Сливен", "добрич": "Добрич",
    "шумен": "Шумен", "перник": "Перник", "хасково": "Хасково", "ямбол": "Ямбол",
    "пазарджик": "Пазарджик", "благоевград": "Благоевград", "велико-търново": "Велико Търново",
    "враца": "Враца", "габрово": "Габрово", "विदिन": "Видин", "монтана": "Монтана",
    "кюстендил": "Кюстендил", "кърджали": "Кърджали", "ловеч": "Ловеч", "силистра": "Силистра",
    "разград": "Разград", "смолян": "Смолян", "търговище": "Търговище", "дупница": "Дупница",
    "казанлък": "Казанлък", "асеновград": "Асеновград", "димитровград": "Димитровград",
    "сандански": "Сандански", "самоков": "Самоков", "лом": "Лом", "свищов": "Свищов",
    "троян": "Троян", "велинград": "Велинград", "ботевград": "Ботевград", "гоце-делчев": "Гоце Делчев",
    "пещера": "Пещера", "карлово": "Карлово", "свиленград": "Свиленград", "панагюрище": "Панагюрище",
    "чирпан": "Чирпан", "попово": "Попово", "раковски": "Раковски", "радомир": "Радомир",
    "първомай": "Първомай", "берковица": "Берковица", "раднево": "Раднево", "поморие": "Поморие",
    "провадия": "Провадия", "нови-пазар": "Нови Пазар", "червен-бряг": "Червен бряг",
    "козлодуй": "Козлодуй", "севлиево": "Севлиево", "мездра": "Мездра", "ихтиман": "Ихтиман",
    "омуртаг": "Омуртаг", "симитли": "Симитли", "септември": "Септември", "сопот": "Сопот",
    "кричим": "Кричим", "белослав": "Белослав", "девня": "Девня", "божурище": "Божурище",
    "костинброд": "Костинброд", "елин-пелин": "Елин Пелин"
};

function getCityFromSlug(slug: string): string | null {
    const decodedSlug = decodeURIComponent(slug).toLowerCase();
    if (!decodedSlug.startsWith(PREFIX)) return null;
    const cityPart = decodedSlug.replace(PREFIX, "");
    return CITIES_DATA[cityPart] || null;
}

const getGeneralCitySupplement = (cityName: string) => `
    <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Разширен Технически Анализ на Покривните Системи в ${cityName}</h2>
    <p class="mb-6">В съвременното строителство в региона на ${cityName}, професионалният <strong>ремонт на покриви</strong> не е просто козметична поправка, а дълбок инженерингов процес. В Ирис Билд Инженеринг прилагаме научни стандарти, които гарантират устойчивост на конструкциите за десетилетия. Изборът на правилни <a href="/ceni" class="text-[#efc802] font-black underline">цени за ремонт на покриви</a> е баланс между първоначална инвестиция и дългосрочна експлоатация.</p>
    
    <h3 class="text-2xl font-black mt-8 mb-4">Термодинамика и Точка на Оросяване в ${cityName}</h3>
    <p class="mb-6">Критичният фактор за всеки покрив в ${cityName} е управлението на водната пара. Когато топъл, влажен въздух от вътрешността на сградата се издига, той преминава през таванската плоча. Ако не е осигурена правилна вентилация чрез т.нар. "двойна скара", този въздух достига точката на оросяване при контакт със студената повърхност на керемидите. Резултатът е конденз, който постепенно разрушава дървената конструкция и компрометира всяка <a href="/services/hidroizolacia" class="text-[#efc802] font-black underline">хидроизолация на покриви</a>.</p>
    
    <h3 class="text-2xl font-black mt-8 mb-4">Молекулярна структура на Битумните Мембрани</h3>
    <p class="mb-6">При работа в ${cityName}, ние използваме изключително SBS (Стирол-Бутадиен-Стирол) модифициран битум. За разлика от стандартния воалит, SBS добавкаца създава триизмерна мрежа в битумната матрица, която придава на материала "памет". Това е от съществено значение при определяне на реалните <a href="/ceni" class="text-[#efc802] font-black underline">цени на покриви</a> – по-скъпият материал спестява десетки ремонти в бъдеще.</p>

    <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Статика и Динамично Натоварване за ${cityName}</h2>
    <p class="mb-6">Всеки <a href="/services/novi-pokrivi" class="text-[#efc802] font-black underline">нов покрив в ${cityName}</a> трябва да бъде проектиран да издържа на комбинирани натоварвания. В България снежното натоварване в северните райони може да бъде екстремно. Инженерите на Ирис Билд изчисляват сечението на ребрата с 20% резерв на безопасност.</p>
    
    <h3 class="text-2xl font-black mt-8 mb-4">Ветрово Натоварване и Механично Укрепване</h3>
    <p class="mb-6">Вятърът се опитва да "вдигне" покрива чрез аеродинамична подемна сила. При <a href="/services/remont-na-pokrivi" class="text-[#efc802] font-black underline">ремонт на покриви в ${cityName}</a>, ние прилагаме засилено механично фиксиране. Всяка керемида в периферните зони се захваща със специални ветроупорни скоби. Това предотвратява "ефекта на доминото" при буря.</p>

    <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Химическа Устойчивост и Градска Среда</h2>
    <p class="mb-6">В градската среда на ${cityName}, дъждовната вода често има киселинен характер поради азотните оксиди. Това изисква тенекеджийските елементи да са защитени с полимерно покритие. Стандартната поцинкована ламарина губи защитния си слой за 5-7 години. При нас цените включват материали, които не реагират с киселинните валежи.</p>

    <h3 class="text-2xl font-black mt-8 mb-4">Подпокривна вентилация и "Ефектът на Комина"</h3>
    <p class="mb-6">Правилно изградената вентилационна система разчита на физичния закон за конвекцията. Студеният въздух влиза през стрехата и се издига нагоре. За да работи това в ${cityName}, контралетвите трябва да са с височина минимум 50 мм. Много "майстори" използват тънки летви, което "задушава" покрива. Ирис Билд никога не прави компромис с този детайл.</p>

    <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Заключение: Инженеринг vs. Кърпене в ${cityName}</h2>
    <p class="mb-6">Разликата между професионалния ремонт и обикновеното кърпене е в детайлите. Пълната диагностика с термокамери, изчисляването на паропропускливостта и правилното натоварване са това, което ни прави лидер. Заявете своя <a href="/kontakti" class="text-[#efc802] font-black underline">безплатен оглед в ${cityName}</a> и получете експертно мнение.</p>
`;

export async function generateStaticParams() {
    return Object.keys(CITIES_DATA).map((city) => ({
        slug: `ремонт-на-покриви-${city}`,
    }));
}

export async function generateMetadata({ params }: { params: any }): Promise<Metadata> {
    const { slug } = await params;
    const cityName = getCityFromSlug(slug);
    if (!cityName) return { title: 'Градът не е намерен' };

    const canonicalUrl = `https://pokrivniteremonti.com/gradove/${slug}`;

    return {
        title: `Ремонт на Покриви ${cityName} - Цени и Качество | pokrivniteremonti.com`,
        description: `Търсите майстор за ремонт на покриви в ${cityName}? ИРИС БИЛД предлага професионална хидроизолация и ремонт в ${cityName} с 15г. гаранция и безплатен оглед.`,
        keywords: [`ремонт на покриви ${cityName}`, `хидроизолация ${cityName}`, `майстори покриви ${cityName}`, `цени покриви ${cityName}`],
        alternates: {
            canonical: canonicalUrl,
        },
    };
}

export default async function CityPage({ params }: { params: any }) {
    const { slug } = await params;
    const cityName = getCityFromSlug(slug);

    if (!cityName) {
        notFound();
    }

    const services = [
        { title: "Ремонт на Покриви", href: "/services/remont-na-pokrivi" },
        { title: "Хидроизолация", href: "/services/hidroizolacia" },
        { title: "Нови Покриви", href: "/services/novi-pokrivi" },
        { title: "Тенекеджийски услуги", href: "/services/tenekedjiiski-uslugi" }
    ];

    const isSofia = cityName === "София";
    const isPlovdiv = cityName === "Пловдив";
    const isVarna = cityName === "Варна";
    const isBurgas = cityName === "Бургас";
    const isPernik = cityName === "Перник";
    const isHaskovo = cityName === "Хасково";

    const baseUrl = 'https://pokrivniteremonti.com';

    const schemaFAQ = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
            { '@type': 'Question', name: `Колко струва ремонт на покрив в ${cityName}?`, acceptedAnswer: { '@type': 'Answer', text: `Цената зависи от вида покрив и обема на работата. Ориентировъчно: частичен ремонт от 300 лв., хидроизолация от 35 лв./кв.м. Безплатен оглед и точна оферта до 24 часа.` } },
            { '@type': 'Question', name: `Колко бързо може да пристигне екип в ${cityName}?`, acceptedAnswer: { '@type': 'Answer', text: `При планови ремонти — оглед до 24–48 часа. При аварии — реакция до 90 минути чрез нашата 24/7 аварийна линия 0892 041 499.` } },
            { '@type': 'Question', name: 'Каква гаранция давате за ремонт на покрив?', acceptedAnswer: { '@type': 'Answer', text: '15 години писмена гаранция за цялостни ремонти и хидроизолации. 10 години за частични интервенции. Документът е персонален и обвързва фирмата с конкретния обект.' } },
            { '@type': 'Question', name: `Работите ли само в ${cityName} или и в региона?`, acceptedAnswer: { '@type': 'Answer', text: `Обслужваме ${cityName} и всички по-малки населени места в радиус от 50 км. Транспортът е включен в офертата.` } },
        ],
    };

    const schemaBreadcrumb = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Начало', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Градове', item: `${baseUrl}/gradove` },
            { '@type': 'ListItem', position: 3, name: `Ремонт на Покриви ${cityName}`, item: `${baseUrl}/gradove/${slug}` },
        ],
    };

    const schemaLocalBusiness = {
        '@context': 'https://schema.org',
        '@type': 'RoofingContractor',
        name: 'Ирис Билд Инженеринг',
        telephone: '+359892041499',
        url: baseUrl,
        areaServed: { '@type': 'City', name: cityName },
        priceRange: '$$',
        openingHours: 'Mo-Su 00:00-24:00',
        hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: `Ремонт на покриви ${cityName}`,
        },
    };

    return (
        <div className="min-h-screen bg-slate-50">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFAQ) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaBreadcrumb) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaLocalBusiness) }} />
            <Header />

            <div className="pt-28 sm:pt-32 pb-12 sm:pb-20 bg-slate-900 relative overflow-hidden text-center text-white">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#efc802]/10 rounded-full blur-[80px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <span className="inline-flex items-center gap-2 bg-[#efc802] text-black px-4 py-1 rounded-full text-[10px] font-black tracking-widest uppercase mb-6">Локални Услуги</span>
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter mb-4 leading-tight">
                        Ремонт на покриви <span className="text-[#efc802]">{cityName}</span>
                    </h1>
                    <p className="text-slate-400 text-sm sm:text-lg font-medium max-w-2xl mx-auto">
                        Професионално качество, писмена гаранция и директни цени от изпълнител за град {cityName} и целия регион.
                    </p>
                </div>
            </div>

            <section className="py-12 sm:py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        <div className="lg:col-span-8">
                            <div className="prose prose-slate prose-lg max-w-none text-slate-600 font-medium leading-relaxed
                                prose-h2:text-3xl prose-h2:font-black prose-h2:text-slate-900 prose-h2:uppercase prose-h2:tracking-tighter prose-h2:mt-12 prose-h2:mb-6 prose-h2:border-l-8 prose-h2:border-[#efc802] prose-h2:pl-6
                                prose-strong:text-slate-900 prose-strong:font-black
                                prose-a:text-[#efc802] prose-a:font-black prose-a:no-underline hover:prose-a:underline
                            ">
                                <h2>Майстори за Покриви в {cityName}</h2>
                                <p>
                                    Търсите ли сигурна фирма за <strong>ремонт на покриви в {cityName}</strong>? ИРИС БИЛД ИНЖЕНЕРИНГ разполага с мобилни екипи, които обслужват района на {cityName} и всички околни населени места. Ние разбираме спецификата на местната архитектура и предлагаме безплатен оглед и изготвяне на оферта до 24 часа.
                                </p>
                                <p>
                                    Нашият 15-годишен опит ни позволява да се справяме с всякакви предизвикателства в <strong>{cityName}</strong> - от стандартно пренареждане на керемиди до сложна <strong>хидроизолация на покриви</strong>. Използваме само сертифицирани материали от лидери като Bramac, Tondach и General Membrane, за да гарантираме дълготрайна защита на Вашия дом.
                                </p>

                                {isHaskovo && (
                                    <div className="mt-16 space-y-12">
                                        <div className="p-10 bg-slate-900 rounded-[3rem] text-white not-prose relative overflow-hidden shadow-2xl">
                                            <div className="absolute top-0 right-0 w-64 h-64 bg-[#efc802]/10 rounded-full blur-[100px]"></div>
                                            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-8 border-l-8 border-[#efc802] pl-8">
                                                Хасково: Техническо Ръководство 2026
                                            </h2>
                                            <p className="text-xl text-slate-300 font-medium leading-relaxed mb-8">
                                                Като един от най-горещите градове в България, Хасково изисква UV-стабилизирани материали и усилена вентилация.
                                            </p>
                                        </div>
                                        <p>Хасково е разположен в зона с интензивно слънцегреене. На повърхността на покрива температурите достигат 85°C. Нашето решение включва SBS-битум с висока точка на омекване.</p>
                                    </div>
                                )}

                                {isPernik && (
                                    <div className="mt-16 space-y-12">
                                        <div className="p-10 bg-slate-900 rounded-[3rem] text-white not-prose relative overflow-hidden shadow-2xl">
                                            <div className="absolute top-0 right-0 w-64 h-64 bg-[#efc802]/10 rounded-full blur-[100px]"></div>
                                            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-8 border-l-8 border-[#efc802] pl-8">
                                                Перник: Устойчивост на Вятър и Бури
                                            </h2>
                                            <p className="text-xl text-slate-300 font-medium leading-relaxed mb-8">
                                                Пернишката котловина е известна със своите ураганни ветрове. Механичното укрепване е наш приоритет.
                                            </p>
                                        </div>
                                        <p>При ремонт на покриви в Перник, ние фиксираме всяка крайни керемида и билен капак със стоманени скоби, за да издържат на пориви над 25 м/с.</p>
                                    </div>
                                )}

                                {isBurgas && (
                                    <div className="mt-16 space-y-12">
                                        <div className="p-10 bg-slate-900 rounded-[3rem] text-white not-prose relative overflow-hidden shadow-2xl">
                                            <div className="absolute top-0 right-0 w-64 h-64 bg-[#efc802]/10 rounded-full blur-[100px]"></div>
                                            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-8 border-l-8 border-[#efc802] pl-8">
                                                Бургас: Защита от Солена Корозия
                                            </h2>
                                            <p className="text-xl text-slate-300 font-medium leading-relaxed mb-8">
                                                Морската сол е враг на метала. Използваме само пластифицирани покрития за тенекеджийските елементи в Бургас.
                                            </p>
                                        </div>
                                        <p>Влагата и соленият спрей в Бургас изискват материали от най-висок клас. Полагаме хидроизолация с повишена плътност за дълготрайна херметичност.</p>
                                    </div>
                                )}

                                {isVarna && (
                                    <div className="mt-16 space-y-12">
                                        <div className="p-10 bg-slate-900 rounded-[3rem] text-white not-prose relative overflow-hidden shadow-2xl">
                                            <div className="absolute top-0 right-0 w-64 h-64 bg-[#efc802]/10 rounded-full blur-[100px]"></div>
                                            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-8 border-l-8 border-[#efc802] pl-8">
                                                Варна: Инженеринг за Морската Столица
                                            </h2>
                                            <p className="text-xl text-slate-300 font-medium leading-relaxed mb-8">
                                                Високата влажност във Варна изисква мощна подпокривна вентилация за предотвратяване на гниене.
                                            </p>
                                        </div>
                                        <p>Във Варна подхождаме към покрива като към палуба. Всеки детайл се запечатва с професионални полиуретанови уплътнители.</p>
                                    </div>
                                )}

                                {isSofia && (
                                    <div className="mt-16 space-y-12">
                                        <div className="p-10 bg-slate-900 rounded-[3rem] text-white not-prose relative overflow-hidden shadow-2xl">
                                            <div className="absolute top-0 right-0 w-64 h-64 bg-[#efc802]/10 rounded-full blur-[100px]"></div>
                                            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-8 border-l-8 border-[#efc802] pl-8">
                                                София: Пълно Техническо Ръководство
                                            </h2>
                                            <p className="text-xl text-slate-300 font-medium leading-relaxed mb-8">
                                                София изисква комплексни решения за сняг, градски смог и амортизирани дървени конструкции.
                                            </p>
                                        </div>
                                        <p>От Лозенец до Люлин, ние обслужваме всички квартали на София с гарантирана бързина и професионализъм.</p>
                                    </div>
                                )}

                                {isPlovdiv && (
                                    <div className="mt-16 space-y-12">
                                        <div className="p-10 bg-slate-900 rounded-[3rem] text-white not-prose relative overflow-hidden shadow-2xl">
                                            <div className="absolute top-0 right-0 w-64 h-64 bg-[#efc802]/10 rounded-full blur-[100px]"></div>
                                            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-8 border-l-8 border-[#efc802] pl-8">
                                                Пловдив: Защита в Тракийската Низина
                                            </h2>
                                            <p className="text-xl text-slate-300 font-medium leading-relaxed mb-8">
                                                Екстремните жеги в Пловдив са основното предизвикателство за хидроизолацията.
                                            </p>
                                        </div>
                                        <p>В Пловдив залагаме на SBS-битум и вентилационни канали, които предпазват жилищните блокове от прегряване.</p>
                                    </div>
                                )}

                                {!isSofia && !isPlovdiv && !isVarna && !isBurgas && !isPernik && !isHaskovo && (
                                    <div className="mt-12" dangerouslySetInnerHTML={{ __html: getGeneralCitySupplement(cityName) }} />
                                )}

                                <h2>Нашите Услуги в град {cityName}</h2>
                                <p>
                                    В район {cityName} предлагаме пълен спектър от професионални покривни дейности:
                                </p>
                                <ul>
                                    <li><strong>Основен ремонт на покриви:</strong> Пълно разкриване, почистване на кал, подмяна на скара и полагане на дифузно фолио.</li>
                                    <li><strong>Хидроизолация:</strong> Професионално газопламъчно лепене на воалит и полагане на течна гума за тераси и плоски покриви в {cityName}.</li>
                                    <li><strong>Изграждане на нови покриви:</strong> Проектиране и монтаж на дървени и метални конструкции с висока здравина.</li>
                                    <li><strong>Тенекеджийски услуги:</strong> Обшиване на комини, монтаж на безшевни улуци и водосточни системи в района на {cityName}.</li>
                                </ul>

                                <h2>Защо да изберете Ирис Билд за Вашия обект в {cityName}?</h2>
                                <p>
                                    Ние вярваме, че покривът е най-важната инвестиция за сигурността на Вашия имот. За всеки проект в <strong>{cityName}</strong> ние предоставяме:
                                </p>
                                <ul>
                                    <li>15 години писмена гаранция и легитимен договор.</li>
                                    <li>Директни цени от изпълнител без излишни прекупвачи.</li>
                                    <li>Собствен транспорт и скеле, което ни прави по-бързи от конкуренцията.</li>
                                    <li>Екип от специалисти с над 15г. опит на терен в цяла България.</li>
                                </ul>
                                <p>
                                    Вижте нашите актуални <Link href="/ceni">цени за ремонт на покриви</Link> и се свържете с нас още днес за консултация. Не отлагайте защитата на дома си в {cityName}!
                                </p>
                            </div>
                        </div>

                        <div className="lg:col-span-4 space-y-8">
                            <div className="sticky top-24">
                                <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#efc802]/10 rounded-full blur-3xl"></div>
                                    <h3 className="text-xl font-black mb-8 uppercase tracking-tighter">Бързи Връзки</h3>
                                    <div className="space-y-4">
                                        {services.map((service) => (
                                            <Link 
                                                key={service.href} 
                                                href={service.href}
                                                className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl group hover:bg-[#efc802] hover:text-black transition-all"
                                            >
                                                <span className="font-black text-xs uppercase tracking-widest">{service.title}</span>
                                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                            </Link>
                                        ))}
                                    </div>

                                    <div className="mt-12 pt-8 border-t border-white/10 text-center">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-[#efc802] mb-4">Обадете се сега</p>
                                        <a 
                                            href="tel:+359892041499" 
                                            className="text-2xl font-black block whitespace-nowrap hover:text-[#efc802] transition-colors"
                                        >
                                            0892 041 499
                                        </a>
                                    </div>
                                </div>

                                <div className="mt-8 bg-[#efc802] rounded-[2.5rem] p-10 shadow-xl group hover:scale-[1.02] transition-transform">
                                    <Zap className="w-10 h-10 text-black mb-6" />
                                    <h4 className="text-xl font-black uppercase tracking-tighter mb-4 leading-none">Безплатен Оглед в {cityName}</h4>
                                    <p className="text-black/70 text-xs font-bold uppercase mb-8">Нашите майстори са на разположение 24/7 за вашия регион.</p>
                                    <Link href="/kontakti" className="inline-flex items-center justify-center gap-2 bg-black text-white w-full py-4 rounded-xl font-black text-[10px] uppercase tracking-widest whitespace-nowrap">
                                        ЗАЯВИ ОГЛЕД <CheckCircle2 className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
