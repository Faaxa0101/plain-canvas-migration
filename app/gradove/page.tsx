
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import { MapPin, Phone, ShieldCheck, CheckCircle2, Truck, Zap } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
    title: "Ремонт на Покриви в Цяла България - София, Пловдив, Варна, Бургас | ИРИС БИЛД",
    description: "Професионални майстори за ремонт на покриви във всички градове на България. София, Пловдив, Варна, Бургас, Благоевград и страната. 15г. гаранция и безплатен оглед.",
    keywords: ["ремонт на покриви софия", "ремонт на покриви пловдив", "ремонт на покриви варна", "ремонт на покриви бургас", "ремонт на покриви благоевград", "ремонт на покриви враца", "ремонт на покриви шумен"],
};

const MAIN_CITIES = [
    "София", "Пловдив", "Варна", "Бургас", "Русе", "Стара Загора", "Плевен", "Сливен", 
    "Добрич", "Шумен", "Перник", "Хасково", "Ямбол", "Пазарджик", "Благоевград", 
    "Велико Търново", "Враца", "Габрово", "Видин", "Монтана", "Кюстендил", 
    "Кърджали", "Ловеч", "Силистра", "Разград", "Смолян", "Търговище"
];

const ADDITIONAL_TOWNS = [
    "Дупница", "Казанлък", "Асеновград", "Димитровград", "Сандански", "Самоков", "Лом", 
    "Свищов", "Троян", "Велинград", "Ботевград", "Гоце Делчев", "Пещера", "Карлово", 
    "Свиленград", "Панагюрище", "Чирпан", "Попово", "Раковски", "Радомир", "Първомай", 
    "Берковица", "Раднево", "Поморие", "Провадия", "Нови Пазар", "Червен бряг", 
    "Козлодуй", "Севлиево", "Мездра", "Ихтиман", "Омуртаг", "Симитли", "Септември", 
    "Сопот", "Кричим", "Белослав", "Девня", "Божурище", "Костинброд", "Елин Пелин"
];

export default function GradovePage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Service",
        "serviceType": "Ремонт на покриви",
        "provider": {
            "@type": "LocalBusiness",
            "name": "ИРИС БИЛД ИНЖЕНЕРИНГ",
            "telephone": "+359892041499",
            "priceRange": "$$"
        },
        "areaServed": [...MAIN_CITIES, ...ADDITIONAL_TOWNS].map(city => ({
            "@type": "City",
            "name": city
        }))
    };

    return (
        <div className="min-h-screen bg-slate-50">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />

            <div className="pt-28 sm:pt-32 pb-12 sm:pb-20 bg-slate-900 relative overflow-hidden text-white">
                <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-[#efc802]/10 rounded-full blur-[80px] sm:blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] sm:text-[10px] font-black tracking-widest uppercase text-[#efc802] mb-6">Регионално покритие</span>
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter mb-4 leading-tight">
                        Ремонт на Покриви в <span className="text-[#efc802]">Цяла България</span>
                    </h1>
                    <p className="text-slate-400 text-sm sm:text-lg font-medium max-w-3xl mx-auto">
                        Ирис Билд Инженеринг обслужва всички 28 областни центъра и по-малките населени места с мобилни екипи и собствен транспорт.
                    </p>
                </div>
            </div>

            <section className="py-12 sm:py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center mb-16 sm:mb-20">
                        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 uppercase tracking-tighter mb-6">Вашият Майстор за Покриви е Близо до Вас</h2>
                        <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-medium">
                            Независимо дали се намирате в сърцето на <strong>София</strong>, по Черноморието във <strong>Варна</strong> или <strong>Бургас</strong>, или в подножието на Родопите в <strong>Пловдив</strong>, нашият екип пристига до 24 часа за безплатен оглед. Ние разполагаме с камиони, скелета и професионално оборудване, което ни прави независими от местни подизпълнители.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                        <div className="p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 flex flex-col items-center text-center">
                            <Truck className="w-12 h-12 text-[#efc802] mb-6" />
                            <h3 className="text-xl font-black uppercase tracking-tight mb-4 text-slate-900">Собствена Логистика</h3>
                            <p className="text-slate-500 text-sm font-bold">Доставяме материали (Bramac, Tondach, General Membrane) във всяка точка на страната без допълнително оскъпяване.</p>
                        </div>
                        <div className="p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 flex flex-col items-center text-center">
                            <Zap className="w-12 h-12 text-[#efc802] mb-6" />
                            <h3 className="text-xl font-black uppercase tracking-tight mb-4 text-slate-900">Експресна Реакция</h3>
                            <p className="text-slate-500 text-sm font-bold">Мобилни екипи в Пловдив, Благоевград, Шумен и Враца, готови за авариен ремонт до 24 часа.</p>
                        </div>
                        <div className="p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 flex flex-col items-center text-center">
                            <ShieldCheck className="w-12 h-12 text-[#efc802] mb-6" />
                            <h3 className="text-xl font-black uppercase tracking-tight mb-4 text-slate-900">Национална Гаранция</h3>
                            <p className="text-slate-500 text-sm font-bold">15 години писмена гаранция за всеки обект в България, валидна пред закона.</p>
                        </div>
                    </div>

                    <div className="bg-slate-900 rounded-[3rem] p-8 sm:p-16 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-[#efc802]"></div>
                        <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tighter mb-12 text-center">
                            Ремонт на покриви - Списък на обслужваните градове
                        </h2>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-12 mb-16">
                            {MAIN_CITIES.map((city) => (
                                <div key={city} className="group border-b border-white/10 pb-4 hover:border-[#efc802] transition-colors">
                                    <div className="flex items-center gap-3">
                                        <MapPin className="w-4 h-4 text-[#efc802]" />
                                        <h4 className="text-sm sm:text-base font-black uppercase tracking-tight text-white group-hover:text-[#efc802]">
                                            Ремонт на покриви {city}
                                        </h4>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="pt-12 border-t border-white/10">
                            <h3 className="text-xl font-black uppercase tracking-widest mb-8 text-center text-slate-400">Обслужваме и всички останали градове:</h3>
                            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
                                {ADDITIONAL_TOWNS.map((town) => (
                                    <span key={town} className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-slate-500 hover:text-white transition-colors cursor-default">
                                        {town}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-slate-50">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 uppercase tracking-tighter mb-8 leading-none">
                                Защо сме лидер в <br /> <span className="text-[#efc802]">цяла България?</span>
                            </h2>
                            <div className="space-y-6 text-slate-600 font-medium">
                                <p><strong>1. Физическо присъствие:</strong> Имаме складови бази и екипи, стратегически разположени в София, Пловдив и Шумен.</p>
                                <p><strong>2. Прозрачни цени:</strong> Без значение от отдалечеността на обекта, ние предлагаме конкурентни <Link href="/ceni" className="text-[#efc802] font-black underline">цени за ремонт на покриви</Link>.</p>
                                <p><strong>3. Експертиза:</strong> Познаваме спецификите на старите възрожденски покриви във Велико Търново и новите плоски покриви по Черноморието.</p>
                            </div>
                            <div className="mt-10">
                                <Link href="/kontakti" className="inline-flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-[#efc802] hover:text-black transition-all">
                                    ЗАЯВИ БЕЗПЛАТЕН ОГЛЕД <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute -inset-4 bg-[#efc802]/10 rounded-[3rem] blur-3xl"></div>
                            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white aspect-[4/5]">
                                <img src="https://picsum.photos/seed/bulgaria-roof/800/1000" alt="Ремонт на покриви в България" className="w-full h-full object-cover" />
                                <div className="absolute bottom-6 left-6 right-6 bg-slate-900/90 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-[#efc802] rounded-xl flex items-center justify-center shrink-0">
                                            <ShieldCheck className="w-6 h-6 text-black" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black uppercase text-[#efc802] tracking-widest mb-1">Пълно покритие</p>
                                            <p className="text-sm font-black text-white">Обслужваме всички 265 общини в България</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-4xl mx-auto bg-[#efc802] rounded-[3rem] p-12 sm:p-20 text-black shadow-2xl relative overflow-hidden group hover:scale-[1.02] transition-transform duration-500">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-[80px] translate-x-1/2 -translate-y-1/2"></div>
                        <h3 className="text-3xl sm:text-5xl font-black mb-8 uppercase tracking-tighter leading-tight">
                            Нуждаете се от майстор <br />
                            <span className="bg-black text-white px-4 py-1">още днес?</span>
                        </h3>
                        <p className="text-black/70 text-base sm:text-xl mb-12 font-bold max-w-xl mx-auto">
                            Не губете време. Свържете се con нас за експресна оферта за ремонт на покриви във вашия град.
                        </p>
                        <a 
                            href="tel:+359892041499" 
                            className="inline-flex items-center gap-4 bg-black text-white px-10 py-6 sm:px-16 sm:py-8 rounded-2xl font-black text-xl sm:text-3xl hover:bg-slate-800 transition-all shadow-xl active:scale-95 whitespace-nowrap"
                        >
                            <Phone className="w-8 h-8 sm:w-10 sm:h-10" />
                            0892 041 499
                        </a>
                        <p className="mt-8 text-[10px] font-black uppercase tracking-[0.2em] opacity-50">Работим 24/7 в цялата страна</p>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

function ArrowRight({ className }: { className?: string }) {
    return (
        <svg 
            className={className} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
        >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
    );
}
