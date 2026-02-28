
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import { MapPin, Phone, ShieldCheck, Zap, Truck, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
    title: "Ремонт на Покриви в Цяла България - Изберете Вашия Град | pokrivniteremonti.com",
    description: "Професионален ремонт на покриви, хидроизолация и тенекеджийски услуги във всички области на България. Изберете вашия град за безплатен оглед и 15г. гаранция.",
    keywords: ["ремонт на покриви градове", "майстори за покриви българия", "ремонт на покриви софия", "ремонт на покриви пловдив", "ремонт на покриви варна"],
};

const CITIES_MAP = [
    { name: "София", slug: "sofia" },
    { name: "Пловдив", slug: "plovdiv" },
    { name: "Варна", slug: "varna" },
    { name: "Бургас", slug: "burgas" },
    { name: "Русе", slug: "ruse" },
    { name: "Стара Загора", slug: "stara-zagora" },
    { name: "Плевен", slug: "pleven" },
    { name: "Сливен", slug: "sliven" },
    { name: "Добрич", slug: "dobrich" },
    { name: "Шумен", slug: "shumen" },
    { name: "Перник", slug: "pernik" },
    { name: "Хасково", slug: "haskovo" },
    { name: "Ямбол", slug: "yambol" },
    { name: "Пазарджик", slug: "pazardjik" },
    { name: "Благоевград", slug: "blagoevgrad" },
    { name: "Велико Търново", slug: "veliko-turnovo" },
    { name: "Враца", slug: "vraca" },
    { name: "Габрово", slug: "gabrovo" },
    { name: "Видин", slug: "vidin" },
    { name: "Монтана", slug: "montana" },
    { name: "Кюстендил", slug: "kyustendil" },
    { name: "Кърджали", slug: "kurdjali" },
    { name: "Ловеч", slug: "lovech" },
    { name: "Силистра", slug: "silistra" },
    { name: "Разград", slug: "razgrad" },
    { name: "Смолян", slug: "smolyan" },
    { name: "Търговище", slug: "turgovishte" }
];

const ADDITIONAL_TOWNS = [
    { name: "Дупница", slug: "dupnica" },
    { name: "Казанлък", slug: "kazanluk" },
    { name: "Асеновград", slug: "asenovgrad" },
    { name: "Димитровград", slug: "dimitrovgrad" },
    { name: "Сандански", slug: "sandanski" },
    { name: "Самоков", slug: "samokov" },
    { name: "Лом", slug: "lom" },
    { name: "Свищов", slug: "svishtov" },
    { name: "Троян", slug: "troyan" },
    { name: "Велинград", slug: "velingrad" },
    { name: "Ботевград", slug: "botevgrad" },
    { name: "Гоце Делчев", slug: "goce-delchev" },
    { name: "Пещера", slug: "peshtera" },
    { name: "Карлово", slug: "karlovo" },
    { name: "Свиленград", slug: "svilengrad" },
    { name: "Панагюрище", slug: "panagyurishte" },
    { name: "Чирпан", slug: "chirpan" },
    { name: "Попово", slug: "popovo" },
    { name: "Раковски", slug: "rakovski" },
    { name: "Радомир", slug: "radomir" },
    { name: "Първомай", slug: "purvomay" },
    { name: "Берковица", slug: "berkovica" },
    { name: "Раднево", slug: "radnevo" },
    { name: "Поморие", slug: "pomorie" },
    { name: "Провадия", slug: "provadiya" },
    { name: "Нови Пазар", slug: "novi-pazar" },
    { name: "Червен бряг", slug: "cherven-bryag" },
    { name: "Козлодуй", slug: "kozloduy" },
    { name: "Севлиево", slug: "sevlievo" },
    { name: "Мездра", slug: "mezdra" },
    { name: "Ихтиман", slug: "ihtiman" },
    { name: "Омуртаг", slug: "omurtag" },
    { name: "Симитли", slug: "simitli" },
    { name: "Септември", slug: "septemvri" },
    { name: "Сопот", slug: "sopot" },
    { name: "Кричим", slug: "krichim" },
    { name: "Белослав", slug: "beloslav" },
    { name: "Девня", slug: "devnya" },
    { name: "Божурище", slug: "bojurishte" },
    { name: "Костинброд", slug: "kostinbrod" },
    { name: "Елин Пелин", slug: "elin-pelin" }
];

export default function GradovePage() {
    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            <div className="pt-28 sm:pt-32 pb-12 sm:pb-20 bg-slate-900 relative overflow-hidden text-white text-center">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#efc802]/10 rounded-full blur-[80px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] sm:text-[10px] font-black tracking-widest uppercase text-[#efc802] mb-6">Регионално покритие</span>
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter mb-4 leading-tight">
                        Ремонт на Покриви в <span className="text-[#efc802]">Цяла България</span>
                    </h1>
                    <p className="text-slate-400 text-sm sm:text-lg font-medium max-w-3xl mx-auto leading-relaxed">
                        Изберете вашия град, за да получите индивидуална оферта от нашите локални екипи. ИРИС БИЛД обслужва всяко населено място с гарантирано качество.
                    </p>
                </div>
            </div>

            <section className="py-12 sm:py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                        <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 flex flex-col items-center text-center">
                            <Truck className="w-12 h-12 text-[#efc802] mb-6" />
                            <h3 className="text-xl font-black uppercase tracking-tight mb-4">Собствен Транспорт</h3>
                            <p className="text-slate-500 text-sm font-bold leading-relaxed">Доставяме материали (Bramac, Tondach) до всяка точка на страната без оскъпяване.</p>
                        </div>
                        <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 flex flex-col items-center text-center">
                            <Zap className="w-12 h-12 text-[#efc802] mb-6" />
                            <h3 className="text-xl font-black uppercase tracking-tight mb-4">Експресен Оглед</h3>
                            <p className="text-slate-500 text-sm font-bold leading-relaxed">Мобилни екипи във Вашия регион, готови за инспекция до 24 часа след обаждане.</p>
                        </div>
                        <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 flex flex-col items-center text-center">
                            <ShieldCheck className="w-12 h-12 text-[#efc802] mb-6" />
                            <h3 className="text-xl font-black uppercase tracking-tight mb-4">Национална Гаранция</h3>
                            <p className="text-slate-500 text-sm font-bold leading-relaxed">15 години писмена гаранция за всеки обект, независимо от местоположението му.</p>
                        </div>
                    </div>

                    <div className="bg-slate-900 rounded-[3rem] p-8 sm:p-12 md:p-16 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-[#efc802]"></div>
                        <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tighter mb-12 text-center">
                            Изберете град за ремонт на покрив
                        </h2>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-16">
                            {CITIES_MAP.map((city) => (
                                <Link 
                                    key={city.slug} 
                                    href={`/gradove/${city.slug}`}
                                    className="group bg-white/5 border border-white/10 p-5 sm:p-6 rounded-2xl hover:bg-[#efc802] hover:border-[#efc802] transition-all duration-300"
                                >
                                    <div className="flex items-center justify-between gap-4">
                                        <div className="flex items-center gap-3">
                                            <MapPin className="w-5 h-5 text-[#efc802] group-hover:text-black shrink-0 transition-colors" />
                                            <h4 className="text-sm sm:text-base font-black uppercase tracking-tight text-white group-hover:text-black leading-tight transition-colors">
                                                Ремонт на покриви {city.name}
                                            </h4>
                                        </div>
                                        <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-black group-hover:translate-x-1 transition-all" />
                                    </div>
                                </Link>
                            ))}
                        </div>

                        <div className="pt-12 border-t border-white/10">
                            <h3 className="text-xl font-black uppercase tracking-widest mb-8 text-center text-slate-400">Всички останали градове:</h3>
                            <div className="flex flex-wrap justify-center gap-x-4 sm:gap-x-6 gap-y-4">
                                {ADDITIONAL_TOWNS.map((town) => (
                                    <Link 
                                        key={town.slug} 
                                        href={`/gradove/${town.slug}`}
                                        className="bg-white/5 px-4 py-2 rounded-lg text-[10px] sm:text-xs font-black uppercase tracking-widest text-slate-300 hover:bg-[#efc802] hover:text-black transition-all"
                                    >
                                        {town.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
