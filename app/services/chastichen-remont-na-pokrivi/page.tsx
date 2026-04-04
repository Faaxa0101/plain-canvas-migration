
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Phone, ArrowRight, Wrench, CheckCircle2, ShieldCheck, Clock, MapPin, Zap } from 'lucide-react';
import type { Metadata } from 'next';

const CITIES = [
    "София", "Пловдив", "Варна", "Бургас", "Русе", "Стара Загора", "Плевен", "Сливен", 
    "Добрич", "Шумен", "Перник", "Хасково", "Ямбол", "Пазарджик", "Благоевград", 
    "Велико Търново", "Враца", "Габрово", "Видин", "Монтана", "Кюстендил", 
    "Кърджали", "Ловеч", "Силистра", "Разград", "Смолян", "Търговище", "Дупница",
    "Казанлък", "Асеновград", "Димитровград", "Сандански", "Самоков", "Лом", "Свищов",
    "Троян", "Велинград", "Ботевград", "Гоце Делчев", "Пещера", "Карлово", 
    "Свиленград", "Панагюрище", "Чирпан", "Попово", "Раковски", "Радомир", 
    "Първомай", "Берковица", "Раднево", "Поморие", "Провадия", "Нови Пазар", 
    "Червен Бряг", "Козлодуй", "Севлиево", "Мездра", "Ихтиман", "Омуртаг", 
    "Симитли", "Септември", "Сопот", "Кричим", "Белослав", "Девня", "Божурище", 
    "Костинброд", "Елин Пелин"
];

export const metadata: Metadata = {
    title: "Частичен Ремонт на Покриви - Спиране на Течове и Кърпене | ИРИС БИЛД",
    description: "Професионален частичен ремонт на покриви в цяла България. Спешно отстраняване на течове, подмяна на керемиди и кърпене на хидроизолация с гаранция.",
    keywords: ["частичен ремонт на покриви", "кърпене на покрив", "смяна на керемиди", "спиране на теч от покрив", "ремонт на покриви софия частичен"],
    alternates: {
        canonical: 'https://pokrivniteremonti.com/services/chastichen-remont-na-pokrivi',
    },
};

export default function PartialRepairHub() {
    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            <div className="pt-28 sm:pt-32 pb-16 sm:pb-24 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-[#efc802]/10 rounded-full blur-[80px] sm:blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] sm:text-[10px] font-black tracking-widest uppercase text-[#efc802] mb-6">Спешна помощ</span>
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4 leading-tight">
                        Частичен Ремонт на Покриви
                    </h1>
                    <p className="text-slate-400 text-sm sm:text-lg font-medium max-w-2xl mx-auto">
                        Експертно отстраняване на локални дефекти, спиране на течове и профилактика във всяка точка на България.
                    </p>
                </div>
            </div>

            <section className="py-12 sm:py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                        <div className="space-y-8">
                            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 uppercase tracking-tighter border-l-8 border-[#efc802] pl-6">
                                Кога е възможен частичен ремонт?
                            </h2>
                            <div className="prose prose-slate prose-lg text-slate-600 font-medium leading-relaxed">
                                <p>
                                    Частичният ремонт е най-бюджетното решение, когато основата на покрива е здрава, но има конкретни компрометирани зони. Нашите екипи използват термокамери за прецизна локализация на течовете, което позволява да поправим само това, което е необходимо.
                                </p>
                                <ul className="space-y-4 not-prose mt-8">
                                    <li className="flex items-center gap-3 text-sm font-black uppercase text-slate-800 tracking-tight">
                                        <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0" /> Подмяна на счупени или разместени керемиди
                                    </li>
                                    <li className="flex items-center gap-3 text-sm font-black uppercase text-slate-800 tracking-tight">
                                        <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0" /> Изкърпване на битумна хидроизолация (воалит)
                                    </li>
                                    <li className="flex items-center gap-3 text-sm font-black uppercase text-slate-800 tracking-tight">
                                        <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0" /> Измазване на капаци и почистване на улуци
                                    </li>
                                    <li className="flex items-center gap-3 text-sm font-black uppercase text-slate-800 tracking-tight">
                                        <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0" /> Ремонт на тенекеджийски обшивки около комини
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-slate-50 aspect-video">
                            <img src="https://i.ibb.co/HDR4pdgT/2020-4.jpg" alt="Частичен ремонт на покрив" className="w-full h-full object-cover" />
                        </div>
                    </div>

                    <div className="bg-slate-900 rounded-[3rem] p-8 sm:p-16 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#efc802]/5 rounded-full blur-[100px]"></div>
                        <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tighter mb-12 text-center">
                            Изберете град за <span className="text-[#efc802]">частичен ремонт</span>
                        </h2>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                            {CITIES.map((city) => (
                                <Link 
                                    key={city} 
                                    href={`/services/chastichen-remont-na-pokrivi/частичен-ремонт-на-покриви-${city.toLowerCase().replace(/ /g, '-')}`}
                                    className="group bg-white/5 border border-white/10 p-4 rounded-2xl hover:bg-[#efc802] hover:border-[#efc802] transition-all duration-300"
                                >
                                    <div className="flex items-center justify-between gap-3">
                                        <div className="flex items-center gap-2">
                                            <MapPin className="w-4 h-4 text-[#efc802] group-hover:text-black shrink-0" />
                                            <h4 className="text-[10px] sm:text-xs font-black uppercase tracking-tight text-white group-hover:text-black leading-tight">
                                                {city}
                                            </h4>
                                        </div>
                                        <ArrowRight className="w-3 h-3 text-white/30 group-hover:text-black group-hover:translate-x-1 transition-all" />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
