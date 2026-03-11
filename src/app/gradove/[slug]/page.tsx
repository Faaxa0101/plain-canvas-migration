import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Phone, CheckCircle2, ShieldCheck, Zap, ArrowRight, MapPin, Award, Clock } from 'lucide-react';
import type { Metadata } from 'next';

const PREFIX = "ремонт-на-покриви-";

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
        openGraph: {
            title: `Ремонт на Покриви в ${cityName}`,
            description: `Професионални услуги за Вашия покрив в ${cityName}.`,
            url: canonicalUrl,
        }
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

    return (
        <div className="min-h-screen bg-slate-50">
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
                                <h2>Най-добрите Майстори за Покриви в {cityName}</h2>
                                <p>
                                    Търсите ли сигурна фирма за <strong>ремонт на покриви в {cityName}</strong>? ИРИС БИЛД ИНЖЕНЕРИНГ разполага с мобилни екипи, които обслужват района на {cityName} и всички околни населени места. Ние разбираме спецификата на местната архитектура и предлагаме безплатен оглед и изготвяне на оферта до 24 часа.
                                </p>
                                <p>
                                    Нашият 15-годишен опит ни позволява да се справяме с всякакви предизвикателства в <strong>{cityName}</strong> - от стандартно пренареждане на керемиди до сложна <strong>хидроизолация на покриви</strong>. Използваме само сертифицирани материали от лидери като Bramac, Tondach и General Membrane, за да гарантираме дълготрайна защита на Вашия дом.
                                </p>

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