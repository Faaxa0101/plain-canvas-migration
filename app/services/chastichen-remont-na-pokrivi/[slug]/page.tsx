
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Phone, CheckCircle2, ShieldCheck, Zap, ArrowRight, MapPin, Wrench, Clock, Award, Hammer, HardHat, Droplets } from 'lucide-react';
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

export async function generateMetadata({ params }: { params: any }): Promise<Metadata> {
    const { slug } = await params;
    const cityName = getCityFromSlug(slug);
    if (!cityName) return { title: 'Градът не е намерен' };

    return {
        title: `Частичен Ремонт на Покриви ${cityName} - Спиране на Течове и Кърпене`,
        description: `Търсите майстор за частичен ремонт на покриви в ${cityName}? ИРИС БИЛД предлага експресно спиране на течове, подмяна на керемиди и кърпене на хидроизолация в ${cityName} с гаранция.`,
        keywords: [`частичен ремонт на покриви ${cityName}`, `спиране на течове ${cityName}`, `кърпене на покрив ${cityName}`, `майстори за покриви ${cityName}`],
        alternates: {
            canonical: `https://pokrivniteremonti.com/services/chastichen-remont-na-pokrivi/${slug}`,
        },
    };
}

export default async function PartialRepairCityPage({ params }: { params: any }) {
    const { slug } = await params;
    const cityName = getCityFromSlug(slug);

    if (!cityName) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            <div className="pt-28 sm:pt-32 pb-12 sm:pb-20 bg-slate-900 relative overflow-hidden text-center text-white">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#efc802]/10 rounded-full blur-[80px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <span className="inline-flex items-center gap-2 bg-[#efc802] text-black px-4 py-1 rounded-full text-[10px] font-black tracking-widest uppercase mb-6">Експресна Услуга</span>
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter mb-4 leading-tight">
                        Частичен ремонт на покриви <span className="text-[#efc802]">{cityName}</span>
                    </h1>
                    <p className="text-slate-400 text-sm sm:text-lg font-medium max-w-2xl mx-auto leading-relaxed">
                        Бързо и качествено отстраняване на течове, подмяна на повредени елементи и профилактика в град {cityName}.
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
                                <h2>Професионално кърпене и поправка на покриви в {cityName}</h2>
                                <p>
                                    Не всеки теч изисква цялостна подмяна на покривната система. В ИРИС БИЛД ИНЖЕНЕРИНГ разбираме, че бюджетът е важен фактор, затова предлагаме специализиран <strong>частичен ремонт на покриви в {cityName}</strong>. Нашите екипи са оборудвани с професионални инструменти и материали, за да извършат "хирургическа" поправка на проблемните зони.
                                </p>
                                <p>
                                    Районът на <strong>{cityName}</strong> често е подложен на интензивни атмосферни влияния, които водят до счупени керемиди или разместени капаци. Ние реагираме в рамките на 24 часа за оглед и предлагаме експресно решение, за да защитим интериора на Вашия дом от наводнение.
                                </p>

                                <div className="bg-slate-50 p-10 rounded-[3rem] my-16 border border-slate-100 not-prose">
                                    <h3 className="text-2xl font-black uppercase mb-8 flex items-center gap-3">
                                        <Wrench className="text-[#efc802] w-8 h-8" /> Какво включва поправката в {cityName}?
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-4">
                                            <div className="flex items-start gap-3">
                                                <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0 mt-1" />
                                                <p className="font-bold text-slate-800">Локализиране на течове с термокамера</p>
                                            </div>
                                            <div className="flex items-start gap-3">
                                                <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0 mt-1" />
                                                <p className="font-bold text-slate-800">Подмяна на счупени керамични керемиди</p>
                                            </div>
                                            <div className="flex items-start gap-3">
                                                <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0 mt-1" />
                                                <p className="font-bold text-slate-800">Поправка на билни капаци с вароцимент</p>
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <div className="flex items-start gap-3">
                                                <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0 mt-1" />
                                                <p className="font-bold text-slate-800">Изкърпване на хидроизолация с воалит</p>
                                            </div>
                                            <div className="flex items-start gap-3">
                                                <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0 mt-1" />
                                                <p className="font-bold text-slate-800">Почистване на улуци и водосточни тръби</p>
                                            </div>
                                            <div className="flex items-start gap-3">
                                                <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0 mt-1" />
                                                <p className="font-bold text-slate-800">Запечатване на обшивки около комини</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <h2>Защо да изберете частичен ремонт в {cityName}?</h2>
                                <p>
                                    Основното предимство е скоростта и цената. Вместо седмици работа, частичният <strong>ремонт на покрива в {cityName}</strong> отнема обикновено от 1 до 2 дни. Това е идеално решение при:
                                </p>
                                <ul>
                                    <li>Повреди след силна градушка или буря в региона на {cityName}.</li>
                                    <li>Поява на влажни петна по тавана при топене на сняг.</li>
                                    <li>Компрометирани фуги между керемидите и комините.</li>
                                    <li>Проблеми с воронки и бордове при плоски покриви.</li>
                                </ul>
                                <p>
                                    Вижте нашите актуални <Link href="/ceni">цени за ремонт на покриви</Link> и се свържете с нас за безплатен оглед в {cityName}. Ние гарантираме, че ще намерим най-разумното техническо и финансово решение за Вас.
                                </p>
                            </div>
                        </div>

                        <div className="lg:col-span-4 space-y-8">
                            <div className="sticky top-24">
                                <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#efc802]/10 rounded-full blur-3xl"></div>
                                    <h3 className="text-xl font-black mb-8 uppercase tracking-tighter">Бързи Връзки</h3>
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
                                        <p className="text-[10px] font-black uppercase tracking-widest text-[#efc802] mb-4">Експерт в {cityName}</p>
                                        <a href="tel:+359892041499" className="text-2xl font-black block whitespace-nowrap hover:text-[#efc802] transition-colors">0892 041 499</a>
                                    </div>
                                </div>

                                <div className="mt-8 bg-[#efc802] rounded-[2.5rem] p-10 shadow-xl group hover:scale-[1.02] transition-transform">
                                    <Zap className="w-10 h-10 text-black mb-6" />
                                    <h4 className="text-xl font-black uppercase tracking-tighter mb-4 leading-none">Спешен ремонт в {cityName}</h4>
                                    <p className="text-black/70 text-xs font-bold uppercase mb-8">Имате теч? Нашите майстори са готови за реакция веднага.</p>
                                    <a href="tel:+359892041499" className="inline-flex items-center justify-center gap-2 bg-black text-white w-full py-4 rounded-xl font-black text-[10px] uppercase tracking-widest whitespace-nowrap">
                                        ОБАДИ СЕ СЕГА <Phone className="w-4 h-4" />
                                    </a>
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
