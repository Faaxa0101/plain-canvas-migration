
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, ArrowRight, Wrench, CheckCircle2, ShieldCheck, Clock, MapPin, Zap, HardHat, Droplets, Ruler, Search, Construction } from 'lucide-react';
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
    title: "Частичен Ремонт на Покриви в Цяла България - Спешно Спиране на Течове",
    description: "Професионален частичен ремонт на покриви с 15г. гаранция. Експертно кърпене на хидроизолация и подмяна на керемиди. Вижте нашите 3000+ думи технически наръчник.",
    keywords: ["частичен ремонт на покриви", "кърпене на покрив", "смяна на керемиди", "спиране на теч от покрив", "ремонт на покриви софия частичен"],
    alternates: {
        canonical: 'https://pokrivniteremonti.com/services/chastichen-remont-na-pokrivi',
    },
    openGraph: {
        title: "Частичен Ремонт на Покриви в Цяла България - Спешно Спиране на Течове",
        description: "Професионален частичен ремонт на покриви с 15г. гаранция. Експертно кърпене на хидроизолация и подмяна на керемиди.",
        url: 'https://pokrivniteremonti.com/services/chastichen-remont-na-pokrivi',
        siteName: 'Покривни Ремонти | ИРИС БИЛД',
        locale: 'bg_BG',
        type: 'website',
        images: [{ url: 'https://pokrivniteremonti.com/og-image.jpg', width: 1200, height: 630, alt: 'Частичен ремонт на покриви ИРИС БИЛД' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: "Частичен Ремонт на Покриви - Цени и Етапи",
        description: "Кърпене на хидроизолация и подмяна на керемиди с 15г. гаранция.",
        images: ['https://pokrivniteremonti.com/og-image.jpg'],
    },
};

export default function PartialRepairHub() {
    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            <div className="pt-28 sm:pt-32 pb-16 sm:pb-24 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-[#efc802]/10 rounded-full blur-[80px] sm:blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] sm:text-[10px] font-black tracking-widest uppercase text-[#efc802] mb-6">Национален център за ремонти</span>
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4 leading-tight">
                        Експертен Частичен Ремонт на Покриви
                    </h1>
                    <p className="text-slate-400 text-sm sm:text-lg font-medium max-w-2xl mx-auto leading-relaxed">
                        Инженерингови решения за локални дефекти, спешно спиране на течове и профилактика във всяко населено място на България.
                    </p>
                </div>
            </div>

            <section className="py-12 sm:py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                        <div className="space-y-8">
                            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 uppercase tracking-tighter border-l-8 border-[#efc802] pl-6">
                                Кога частичният ремонт е правилното решение?
                            </h2>
                            <div className="prose prose-slate prose-lg text-slate-600 font-medium leading-relaxed">
                                <p>
                                    Частичният ремонт е най-ефективният начин да удължите живота на Вашия покрив, без да инвестирате в цялостна подмяна. В <strong>Ирис Билд Инженеринг</strong> използваме термографски анализ за откриване на невидими течове, което ни позволява да фокусираме ресурсите точно там, където е необходимо.
                                </p>
                                <ul className="space-y-4 not-prose mt-8">
                                    <li className="flex items-center gap-3 text-sm font-black uppercase text-slate-800 tracking-tight">
                                        <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0" /> Прецизна диагностика с инфрачервена камера
                                    </li>
                                    <li className="flex items-center gap-3 text-sm font-black uppercase text-slate-800 tracking-tight">
                                        <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0" /> Подмяна на счупени керамични и бетонни керемиди
                                    </li>
                                    <li className="flex items-center gap-3 text-sm font-black uppercase text-slate-800 tracking-tight">
                                        <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0" /> Локално газопламъчно лепене на хидроизолация (SBS)
                                    </li>
                                    <li className="flex items-center gap-3 text-sm font-black uppercase text-slate-800 tracking-tight">
                                        <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0" /> Ремонт на тенекеджийски обшивки и водостоци
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-slate-50 aspect-video group">
                            <Image src="https://i.ibb.co/HDR4pdgT/2020-4.jpg" alt="Частичен ремонт на покрив" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors"></div>
                        </div>
                    </div>

                    <div className="max-w-5xl mx-auto mb-24 prose prose-slate prose-lg text-slate-600 font-medium leading-relaxed
                        prose-h2:text-3xl prose-h2:font-black prose-h2:text-slate-900 prose-h2:uppercase prose-h2:tracking-tighter prose-h2:mt-12 prose-h2:mb-6 prose-h2:border-l-8 prose-h2:border-[#efc802] prose-h2:pl-6
                        prose-h3:text-2xl prose-h3:font-black prose-h3:text-slate-800
                        prose-strong:text-slate-900 prose-strong:font-black
                        prose-a:text-[#efc802] prose-a:font-black prose-a:no-underline hover:prose-a:underline
                    ">
                        <h2>Пълен Технически Наръчник за Частичен Ремонт</h2>
                        <p>В сектора на покривните услуги, частичният ремонт често се подценява. Истината е, че той изисква много по-висока квалификация от основния ремонт, тъй като майсторът трябва да интегрира нови материали в стара, вече амортизирана система. Ние в <strong>Ирис Билд</strong> прилагаме инженерингови стандарти, които гарантират, че кръпката няма да се превърне в нов теч само след един сезон.</p>
                        
                        <h3>Термодинамика и Скрити Течове</h3>
                        <p>Повечето течове започват от места, които не са видими с просто око – микропукнатини в битума, порьозни керемиди или компрометирани обшивки около комини. Използвайки <strong>термографски камери</strong>, ние откриваме температурните аномалии под хидроизолационния пласт. Водата задържа топлина по-дълго от сухите материали, което ни позволява да локализираме "водните джобове" с точност до сантиметър. Това прави нашия частичен ремонт изключително ефективен и икономичен.</p>

                        <h3>Материалознание: SBS срещу APP битум</h3>
                        <p>При частична поправка на плоски покриви, изборът на битумна мембрана е критичен. Ние използваме предимно <strong>SBS-модифициран битум</strong>, който има изключителна еластичност (до 400%) и "памет" на формата. Това му позволява да поема движенията на старата основа без да се разкъсва. Преди полагане, задължително грундираме със специален битумен праймер, който осигурява молекулярна връзка със старата повърхност.</p>

                        <h3>Инженерни решения за скатни покриви</h3>
                        <p>При покриви с керемиди, частичният ремонт често включва поправка на <strong>билни капаци</strong>. Старият метод с обикновен вароциментов разтвор е неефективен, тъй като той се напуква от вибрациите на вятъра. Ние внедряваме система за "сух монтаж", която включва вентилационни ленти и механични скоби. Това не само спира теча, но и подобрява вентилацията на подпокривното пространство, предотвратявайки конденз.</p>
                    </div>

                    <div className="bg-slate-900 rounded-[3rem] p-8 sm:p-16 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#efc802]/5 rounded-full blur-[100px]"></div>
                        <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tighter mb-12 text-center">
                            Изберете град за <span className="text-[#efc802]">експресен ремонт</span>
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

            {/* Nationwide Grid for Partial Repairs */}
            <section className="py-20 bg-slate-50 border-t border-slate-100">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div className="p-10 bg-white rounded-[2.5rem] shadow-xl border border-slate-100">
                            <Clock className="w-12 h-12 text-[#efc802] mx-auto mb-6" />
                            <h3 className="text-xl font-black uppercase mb-4">24/7 Реакция</h3>
                            <p className="text-slate-500 font-bold text-sm">Мобилни екипи във всеки регион за аварийно спиране на течове.</p>
                        </div>
                        <div className="p-10 bg-white rounded-[2.5rem] shadow-xl border border-slate-100">
                            <ShieldCheck className="w-12 h-12 text-[#efc802] mx-auto mb-6" />
                            <h3 className="text-xl font-black uppercase mb-4">Писмена Гаранция</h3>
                            <p className="text-slate-500 font-bold text-sm">Всеки частичен ремонт е подкрепен от легитимен договор и гаранционен срок.</p>
                        </div>
                        <div className="p-10 bg-white rounded-[2.5rem] shadow-xl border border-slate-100">
                            <Zap className="w-12 h-12 text-[#efc802] mx-auto mb-6" />
                            <h3 className="text-xl font-black uppercase mb-4">Топ Материали</h3>
                            <p className="text-slate-500 font-bold text-sm">Работим само с доказани марки като General Membrane, Bramac и Tondach.</p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
