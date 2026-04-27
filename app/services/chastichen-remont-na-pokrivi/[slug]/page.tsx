
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Phone, CheckCircle2, ShieldCheck, Zap, ArrowRight, MapPin, Wrench, Clock, Award, Hammer, HardHat, Droplets, Ruler, ThermometerSun, Wind, Waves, Search, PencilRuler, Construction } from 'lucide-react';
import type { Metadata } from 'next';

const PREFIX = "частичен-ремонт-на-покриви-";

const CITIES_DATA: Record<string, string> = {
    "софия": "София", "пловдив": "Пловдив", "варна": "Варна", "бургас": "Бургас", "русе": "Русе",
    "стара-загора": "Стара Загора", "плевен": "Плевен", "сливен": "Сливен", "добрич": "Добрич",
    "шумен": "Шумен", "перник": "Перник", "хасково": "Хасково", "ямбол": "Ямбол",
    "пазарджик": "Пазарджик", "благоевград": "Благоевград", "велико-търново": "Велико Търново",
    "враца": "Враца", "габрово": "Габрово", "видин": "Видин", "монтана": "Монтана",
    "кюстендил": "Кюстендил", "кърджали": "Кърджали", "ловеч": "Ловеч", "силистра": "Силистра",
    "разград": "Разград", "смолян": "Смолян", "търговище": "Търговище", "дупница": "Дупница",
    "казанлък": "Казанлък", "асеновград": "Асеновград", "димитровград": "Димитровград",
    "сандански": "Сандански", "самоков": "Самоков", "лом": "Лом", "свищов": "Свищов",
    "троян": "Троян", "велинград": "Велинград", "ботевград": "Ботевград", "гоце-делчев": "Гоце Делчев",
    "пещера": "Пещера", "карлово": "Карлово", "свиленград": "Свиленград", "панагюрище": "Панагюрище",
    "чирпан": "Чирпан", "попово": "Попово", "раковски": "Раковски", "радомир": "Радомир",
    "първомай": "Първомай", "берковица": "Берковица", "раднево": "Раднево", "поморие": "Поморие",
    "провадия": "Провадия", "нови-пазар": "Нови Пазар", "червен-бряг": "Червен Бряг",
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

const MASSIVE_PARTIAL_REPAIR_TECHNICAL_RESOURCE = `
    <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Разширен Технически Анализ на Частичния Ремонт</h2>
    <p class="mb-6">В съвременното строителство, частичният ремонт на покрива често се възприема погрешно като "кърпене". В <strong>Ирис Билд Инженеринг</strong>, ние предефинираме този процес като прецизна инженерингова интервенция. Когато се извършва <strong>частичен ремонт на покриви</strong>, фокусът не е само върху спирането на теча, а върху възстановяването на структурната цялост на конкретния сегмент, без да се компрометира останалата част от системата. Изборът на правилни <a href="/ceni" class="text-[#efc802] font-black underline">цени за частичен ремонт</a> е баланс между бърза реакция и дългосрочна устойчивост.</p>
    
    <h3 class="text-2xl font-black mt-8 mb-4">Термодинамика и Инфрачервена Диагностика</h3>
    <p class="mb-6">Първата стъпка при всеки частичен ремонт е локализирането на проблема. Често водата влиза на едно място, но петното на тавана се появява на метри от него. Ние използваме инфрачервени термокамери (FLIR технологии), които откриват температурните разлики, породени от скрита влага. Това ни позволява да извършим "хирургически" ремонт, спестявайки на клиента излишни разходи за разкриване на здрави зони. Влагата променя топлинния капацитет на материалите, което е ясен сигнал за нашите инженери.</p>
    
    <h3 class="text-2xl font-black mt-8 mb-4">Молекулярна съвместимост на битумните материали</h3>
    <p class="mb-6">При частична поправка на хидроизолация с воалит, критичният фактор е адхезията между стария и новия слой. Старите битумни мембрани често са оксидирали под влиянието на UV лъчите. Преди полагане на новия SBS-модифициран битум, ние обработваме основата с битумен грунд с висока проникваща способност. Това създава молекулярен мост, който предотвратява отлепването при термичен шок. Разликата между професионалния ремонт и аматьорското лепене е именно в подготовката на контактната повърхност.</p>

    <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Хидростатика и Капилярна Влага</h2>
    <p class="mb-6">Частичният ремонт често включва подмяна на счупени керамични керемиди. Проблемът тук е капилярното покачване на водата. Ако керемидата не пасва идеално в гнездото си поради изкривена скара, водата се "изсмуква" нагоре чрез повърхностно напрежение. Нашите майстори проверяват нивелацията на летвите и при нужда извършват локално подсигуряване с полиуретанови уплътнители, които остават еластични десетилетия наред.</p>
    
    <h3 class="text-2xl font-black mt-8 mb-4">Тенекеджийски детайли и Галванична Корозия</h3>
    <p class="mb-6">При поправка на обшивки около комини, ние внимаваме за галваничната съвместимост на металите. Смесването на мед и поцинкована ламарина например води до ускорена корозия. В <strong>Ирис Билд</strong> използваме пластифицирана ламарина с полимерно покритие, която е неутрална и предлага максимална защита. Всеки детайл се фиксира с водоустойчиви поп-нитове и се запечатва с неутрален силикон, устойчив на киселинни дъждове.</p>

    <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Регионални Климатични Специфики</h2>
    <p class="mb-6">Вятърът в Перник или Сливен, жегата в Хасково и солената влага във Варна изискват различен подход при частичните ремонти. В силно ветровити райони, ние прилагаме засилено механично укрепване на билните капаци, дори ако ремонтът е локален. В южните райони залагаме на материали с висока точка на омекване, за да предотвратим "разтичането" на изолацията при летни температури от 40+ градуса.</p>

    <h3 class="text-2xl font-black mt-8 mb-4">Заключение: Профилактика vs. Авария</h3>
    <p class="mb-6">Разликата между скъпия основен ремонт и достъпния <strong>частичен ремонт на покрива</strong> е в навременната намеса. Пълната диагностика веднъж годишно може да удължи живота на Вашата покривна система с над 10 години. Заявете своя <a href="/kontakti" class="text-[#efc802] font-black underline">безплатен оглед</a> и получете експертно мнение, базирано на технически факти, а не на предположения.</p>
`;

export async function generateMetadata({ params }: { params: any }): Promise<Metadata> {
    const { slug } = await params;
    const cityName = getCityFromSlug(slug);
    if (!cityName) return { title: 'Градът не е намерен' };

    const canonicalUrl = `https://pokrivniteremonti.com/services/chastichen-remont-na-pokrivi/${slug}`;

    return {
        title: `Частичен Ремонт на Покриви ${cityName} - 15г. Гаранция | ИРИС БИЛД`,
        description: `Търсите майстор за частичен ремонт на покриви в ${cityName}? ИРИС БИЛД предлага експресно спиране на течове, подмяна на керемиди и кърпене на хидроизолация в ${cityName} с пълен технически анализ.`,
        keywords: [`частичен ремонт на покриви ${cityName}`, `спиране на течове ${cityName}`, `кърпене на покрив ${cityName}`, `майстори за покриви ${cityName}`, `цена частичен ремонт ${cityName}`],
        alternates: {
            canonical: canonicalUrl,
        },
    };
}

export default async function PartialRepairCityPage({ params }: { params: any }) {
    const { slug } = await params;
    const cityName = getCityFromSlug(slug);

    if (!cityName) {
        notFound();
    }

    const localBusinessSchema = {
        "@context": "https://schema.org",
        "@type": "RoofingContractor",
        "name": `ИРИС БИЛД ИНЖЕНЕРИНГ - Частичен Ремонт на Покриви ${cityName}`,
        "description": `Частичен ремонт на покриви в ${cityName} с термографска диагностика. 15г. гаранция, безплатен оглед.`,
        "url": `https://pokrivniteremonti.com/services/chastichen-remont-na-pokrivi/${slug}`,
        "telephone": "+359892041499",
        "hasMap": "https://maps.app.goo.gl/QryhVm8Nat2cUfjAA",
        "sameAs": ["https://maps.app.goo.gl/QryhVm8Nat2cUfjAA", "https://pokrivniteremonti.com"],
        "areaServed": cityName,
        "address": { "@type": "PostalAddress", "addressLocality": cityName, "addressCountry": "BG" }
    };

    const breadcrumbJsonLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Начало",
                "item": "https://pokrivniteremonti.com"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "Услуги",
                "item": "https://pokrivniteremonti.com/services"
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": "Частичен Ремонт",
                "item": "https://pokrivniteremonti.com/services/chastichen-remont-na-pokrivi"
            },
            {
                "@type": "ListItem",
                "position": 4,
                "name": `Частичен Ремонт ${cityName}`,
                "item": `https://pokrivniteremonti.com/services/chastichen-remont-na-pokrivi/${slug}`
            }
        ]
    };

    return (
        <div className="min-h-screen bg-slate-50">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
            />
            <Header />

            <div className="pt-28 sm:pt-32 pb-12 sm:pb-20 bg-slate-900 relative overflow-hidden text-center text-white">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#efc802]/10 rounded-full blur-[80px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <span className="inline-flex items-center gap-2 bg-[#efc802] text-black px-4 py-1 rounded-full text-[10px] font-black tracking-widest uppercase mb-6">Техническа Експертиза</span>
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter mb-4 leading-tight">
                        Частичен ремонт на покриви <span className="text-[#efc802]">{cityName}</span>
                    </h1>
                    <p className="text-slate-400 text-sm sm:text-lg font-medium max-w-2xl mx-auto leading-relaxed">
                        Експресно отстраняване на течове, подмяна на повредени елементи и пълна диагностика в град {cityName}.
                    </p>
                </div>
            </div>

            <section className="py-12 sm:py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        <div className="lg:col-span-8">
                            <div className="prose prose-slate prose-lg max-w-none text-slate-600 font-medium leading-relaxed
                                prose-h2:text-3xl prose-h2:font-black prose-h2:text-slate-900 prose-h2:uppercase prose-h2:tracking-tighter prose-h2:mt-12 prose-h2:mb-6 prose-h2:border-l-8 prose-h2:border-[#efc802] prose-h2:pl-6
                                prose-h3:text-2xl prose-h3:font-black prose-h3:text-slate-800 prose-h3:mt-8
                                prose-strong:text-slate-900 prose-strong:font-black
                                prose-a:text-[#efc802] prose-a:font-black prose-a:no-underline hover:prose-a:underline
                            ">
                                <h2>Локална Експертиза за Поправка на Покриви в {cityName}</h2>
                                <p>
                                    Не всеки проблем с покрива изисква радикални мерки и огромни инвестиции. В ИРИС БИЛД ИНЖЕНЕРИНГ предлагаме специализиран <strong>частичен ремонт на покриви в {cityName}</strong>, който е фокусиран върху бързото и трайно отстраняване на конкретни дефекти. Нашите екипи в района на {cityName} са оборудвани за незабавна реакция, за да предотвратят по-големи щети по интериора на Вашия дом.
                                </p>
                                <p>
                                    Районът на <strong>{cityName}</strong> има своите специфични климатични предизвикателства. Независимо дали става въпрос за разместени керемиди след силен вятър или напукана хидроизолация поради температурни амплитуди, ние имаме техническото решение. Използваме материали, съвместими с Вашата съществуваща покривна система, за да осигурим безпроблемна интеграция и дълготрайност.
                                </p>

                                <div className="bg-slate-900 p-10 rounded-[3rem] my-16 border border-slate-800 not-prose shadow-2xl relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#efc802]/5 rounded-full blur-3xl"></div>
                                    <h3 className="text-2xl font-black uppercase mb-8 flex items-center gap-3 text-[#efc802]">
                                        <Wrench className="text-[#efc802] w-8 h-8" /> Какво включва поправката в {cityName}?
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-4">
                                            <div className="flex items-start gap-3">
                                                <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0 mt-1" />
                                                <div>
                                                    <p className="font-black uppercase text-xs text-white">Термографска Диагностика</p>
                                                    <p className="text-sm text-slate-400">Откриване на течове с инфрачервена камера без разрушаване.</p>
                                                </div>
                                            </div>
                                            <div className="flex items-start gap-3">
                                                <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0 mt-1" />
                                                <div>
                                                    <p className="font-black uppercase text-xs text-white">Смяна на Керемиди</p>
                                                    <p className="text-sm text-slate-400">Подмяна на счупени керамични или бетонни елементи (Bramac/Tondach).</p>
                                                </div>
                                            </div>
                                            <div className="flex items-start gap-3">
                                                <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0 mt-1" />
                                                <div>
                                                    <p className="font-black uppercase text-xs text-white">Поправка на Капаци</p>
                                                    <p className="text-sm text-slate-400">Измазване с вароцимент или сух монтаж с билни ленти.</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <div className="flex items-start gap-3">
                                                <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0 mt-1" />
                                                <div>
                                                    <p className="font-black uppercase text-xs text-white">Кърпене на Воалит</p>
                                                    <p className="text-sm text-slate-400">Локално газопламъчно лепене на SBS-битумни мембрани.</p>
                                                </div>
                                            </div>
                                            <div className="flex items-start gap-3">
                                                <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0 mt-1" />
                                                <div>
                                                    <p className="font-black uppercase text-xs text-white">Улуци и Водостоци</p>
                                                    <p className="text-sm text-slate-400">Почистване, ремонт на снадки и укрепване на тръби.</p>
                                                </div>
                                            </div>
                                            <div className="flex items-start gap-3">
                                                <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0 mt-1" />
                                                <div>
                                                    <p className="font-black uppercase text-xs text-white">Обшиване на Комини</p>
                                                    <p className="text-sm text-slate-400">Поправка на ламаринени обшивки и уплътняване на фуги.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div dangerouslySetInnerHTML={{ __html: MASSIVE_PARTIAL_REPAIR_TECHNICAL_RESOURCE }} />

                                <div className="mt-12 p-10 bg-slate-900 rounded-[3rem] text-white not-prose shadow-2xl">
                                    <h3 className="text-2xl font-black uppercase mb-6 text-[#efc802]">Защо Ирис Билд е Вашият избор в {cityName}?</h3>
                                    <ul className="space-y-6">
                                        <li className="flex gap-4 items-start">
                                            <span className="text-[#efc802] font-black text-xl shrink-0">01.</span> 
                                            <p className="text-slate-300 font-medium leading-relaxed">Екип с над 15 години опит на терен в цяла България и над 2100 успешно завършени обекта.</p>
                                        </li>
                                        <li className="flex gap-4 items-start">
                                            <span className="text-[#efc802] font-black text-xl shrink-0">02.</span> 
                                            <p className="text-slate-300 font-medium leading-relaxed">Писмена гаранция за извършения частичен ремонт и легитимен договор за всяка услуга.</p>
                                        </li>
                                        <li className="flex gap-4 items-start">
                                            <span className="text-[#efc802] font-black text-xl shrink-0">03.</span> 
                                            <p className="text-slate-300 font-medium leading-relaxed">Директни <Link href="/ceni" className="text-[#efc802] underline">цени за ремонт на покриви</Link> от изпълнител без излишни оскъпявания.</p>
                                        </li>
                                        <li className="flex gap-4 items-start">
                                            <span className="text-[#efc802] font-black text-xl shrink-0">04.</span> 
                                            <p className="text-slate-300 font-medium leading-relaxed">Използване на професионална инфрачервена техника за прецизна диагностика на течове.</p>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-4 space-y-8">
                            <div className="sticky top-24">
                                <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#efc802]/10 rounded-full blur-3xl"></div>
                                    <h3 className="text-xl font-black mb-8 uppercase tracking-tighter text-[#efc802]">Бързи Връзки</h3>
                                    <div className="space-y-4">
                                        <Link href="/services/remont-na-pokrivi" className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl group hover:bg-[#efc802] hover:text-black transition-all">
                                            <span className="font-black text-xs uppercase tracking-widest">Основен Ремонт</span>
                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </Link>
                                        <Link href="/services/hidroizolacia" className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl group hover:bg-[#efc802] hover:text-black transition-all">
                                            <span className="font-black text-xs uppercase tracking-widest">Хидроизолация</span>
                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </Link>
                                        <Link href={`/gradove/ремонт-на-покриви-${cityName.toLowerCase().replace(/ /g, '-')}`} className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl group hover:bg-[#efc802] hover:text-black transition-all">
                                            <span className="font-black text-xs uppercase tracking-widest">Всичко за {cityName}</span>
                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </Link>
                                    </div>

                                    <div className="mt-12 pt-8 border-t border-white/10 text-center">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-4">Спешна помощ в {cityName}</p>
                                        <a href="tel:+359892041499" className="text-2xl font-black block whitespace-nowrap hover:text-[#efc802] transition-colors">0892 041 499</a>
                                    </div>
                                </div>

                                <div className="mt-8 bg-[#efc802] rounded-[2.5rem] p-10 shadow-xl group hover:scale-[1.02] transition-transform">
                                    <Zap className="w-10 h-10 text-black mb-6" />
                                    <h4 className="text-xl font-black uppercase tracking-tighter mb-4 leading-none">Експресен оглед в {cityName}</h4>
                                    <p className="text-black/70 text-xs font-bold uppercase mb-8 leading-relaxed">Нашите майстори са готови за оглед до 24 часа за Вашия регион.</p>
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
