import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CheckCircle2, Phone } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Цени за ремонт на покриви София, Варна, Бургас - Актуални 2026",
    description: "Вижте нашите актуални цени за ремонт на покриви в София, Варна, Бургас, Пловдив и цяла България. Най-добро съотношение цена-качество с гаранция.",
    keywords: [
        "ремонт на покриви цени", 
        "цени ремонт на покриви софия", 
        "цени ремонт на покриви варна", 
        "цени ремонт на покриви бургас", 
        "хидроизолация цени"
    ],
};

export default function Ceni() {
    const roofRepairServices = [
        {
            title: "РЕМОНТ С КЕРЕМИДИ. ВАРИАНТ I",
            image: "https://picsum.photos/seed/price-1/600/400",
            features: [
                "Разкриване на покрива",
                "Почистване на кал",
                "Полагане на чешки воалит",
                "Наковаване на летви",
                "Нареждане на керемиди",
                "Измазване на капаци",
                "Транспортиране на отпадъци"
            ]
        },
        {
            title: "РЕМОНТ С КЕРЕМИДИ. ВАРИАНТ II",
            image: "https://picsum.photos/seed/price-2/600/400",
            highlight: true,
            features: [
                "Разкриване на покрива",
                "Почистване на кал",
                "Дифузно фолио (дишаща мембрана)",
                "Наковаване на летви",
                "Нареждане на керемиди",
                "Измазване на капаци с вароцимент",
                "Транспортиране на отпадъци"
            ]
        },
        {
            title: "РЕМОНТ С КЕРЕМИДИ. ВАРИАНТ III",
            image: "https://picsum.photos/seed/price-3/600/400",
            features: [
                "Разкриване на покрива",
                "Почистване на кал",
                "Полагане на чешки воалит",
                "Наковаване на летви",
                "Нареждане на керемиди",
                "Монтаж на метални листове",
                "Транспортиране на отпадъци"
            ]
        }
    ];

    const specializedServices = [
        {
            title: "ИЗГРАЖДАНЕ НА НОВИ ПОКРИВИ",
            image: "https://picsum.photos/seed/price-4/600/400",
            highlight: true,
            features: [
                "Демонтаж на стара конструкция",
                "Изграждане до дъсчена ламперия",
                "Покриване с нови керемиди",
                "Сух монтаж на билни капаци"
            ]
        },
        {
            title: "ТЕНЕКЕДЖИЙСКИ УСЛУГИ",
            image: "https://picsum.photos/seed/price-5/600/400",
            features: [
                "Обшиване на капандури",
                "Обшиване на комини",
                "Обшиване на бордове",
                "Подулучни и надулучни поли"
            ]
        },
        {
            title: "НАДСТРОЙКА НА ТАВАНИ",
            image: "https://picsum.photos/seed/price-6/600/400",
            features: [
                "Монтаж на стиропор и дюбели",
                "Шпакловка с мрежа",
                "Дълбокопроникващ грунд",
                "Финишна шпакловка и мазилка"
            ]
        }
    ];

    const hydroServices = [
        {
            title: "ХИДРОИЗОЛАЦИЯ. ВАРИАНТ I",
            image: "https://picsum.photos/seed/price-7/600/400",
            features: [
                "Почистване на основата",
                "Изкърпване на отлепени парчета",
                "Грундиране на основата",
                "Хидроизолация SALDNBO (4.5кг)",
                "Газопламъчно залепване"
            ]
        },
        {
            title: "ХИДРОИЗОЛАЦИЯ. ВАРИАНТ II",
            image: "https://picsum.photos/seed/price-8/600/400",
            highlight: true,
            features: [
                "Почистване на основата",
                "Махане на съществуващо фолио",
                "Битумен грунд за основата",
                "Полагане на усилен воалит (4мм)",
                "Грундиране на бордови ламарини"
            ]
        },
        {
            title: "ХИДРОИЗОЛАЦИЯ. ВАРИАНТ III",
            image: "https://picsum.photos/seed/price-9/600/400",
            features: [
                "Почистване на основата",
                "Махане на съществуващо фолио",
                "Битумен грунд",
                "Италиански воалит General (4/5мм)",
                "Грундиране на бордови ламарини"
            ]
        }
    ];

    const renderGrid = (services: any[]) => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service, idx) => (
                <div 
                    key={idx} 
                    className={`group relative flex flex-col rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden border transition-all duration-500 hover:shadow-2xl ${
                        service.highlight 
                        ? 'bg-slate-900 border-slate-800 text-white shadow-xl scale-100 md:scale-105 z-10' 
                        : 'bg-white border-slate-100 text-slate-900'
                    }`}
                >
                    <div className="aspect-video overflow-hidden">
                        <img 
                            src={service.image} 
                            alt={`${service.title} - Ремонт на покриви цени`} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                    </div>
                    <div className="p-6 sm:p-8 flex flex-col flex-grow">
                        <h4 className="text-lg sm:text-xl font-black mb-4 sm:mb-6 uppercase tracking-tighter leading-tight">
                            {service.title}
                        </h4>
                        <ul className="space-y-2.5 sm:space-y-3 mb-6 sm:mb-8 flex-grow">
                            {service.features.map((feature: string, fIdx: number) => (
                                <li key={fIdx} className="flex items-start gap-3 text-xs sm:text-sm font-bold">
                                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#ecc805] shrink-0 mt-0.5" />
                                    <span className={service.highlight ? 'text-slate-300' : 'text-slate-600'}>
                                        {feature}
                                    </span>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-auto space-y-4">
                            <div className={`p-3 sm:p-4 rounded-xl sm:rounded-2xl text-center ${service.highlight ? 'bg-white/5 border border-white/10' : 'bg-slate-50 border border-slate-100'}`}>
                                <span className={`block text-[8px] sm:text-[10px] font-black uppercase tracking-widest mb-1 ${service.highlight ? 'text-[#ecc805]' : 'text-slate-500'}`}>
                                    Специално предложение
                                </span>
                                <span className="text-base sm:text-lg font-black uppercase">Имаме топ цена за теб</span>
                            </div>
                            <a 
                                href="tel:+359892041499" 
                                className="flex items-center justify-center gap-3 bg-[#ecc805] text-black w-full py-4 sm:py-5 rounded-xl sm:rounded-2xl font-black text-sm hover:scale-[1.02] transition-all shadow-lg active:scale-95"
                            >
                                <Phone className="w-4 h-4 sm:w-5 h-5" />
                                ОБАДИ СЕ СЕГА
                            </a>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            {/* Page Header - Significant increase in padding-top for mobile header clearance */}
            <div className="pt-32 sm:pt-32 pb-12 sm:pb-20 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-[#ecc805]/10 rounded-full blur-[80px] sm:blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4 leading-tight">
                        Цени за Ремонт на Покриви
                    </h1>
                    <p className="text-[#ecc805] font-black tracking-[0.1em] sm:tracking-[0.2em] uppercase text-[10px] sm:text-xs">
                        Най-добрите цени за София, Варна, Бургас и цяла България
                    </p>
                </div>
            </div>

            <section className="py-12 sm:py-24">
                <div className="container mx-auto px-4">
                    <div className="mb-16 sm:mb-20">
                        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-8 sm:mb-12 uppercase tracking-tighter border-l-4 sm:border-l-8 border-[#ecc805] pl-4 sm:pl-6 leading-tight">
                            Ремонт на покриви София - Цени с керемиди
                        </h2>
                        {renderGrid(roofRepairServices)}
                    </div>

                    <div className="mb-16 sm:mb-20">
                        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-8 sm:mb-12 uppercase tracking-tighter border-l-4 sm:border-l-8 border-[#ecc805] pl-4 sm:pl-6 leading-tight">
                            Изграждане на покриви Варна и Бургас
                        </h2>
                        {renderGrid(specializedServices)}
                    </div>

                    <div className="mb-16 sm:mb-20">
                        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-8 sm:mb-12 uppercase tracking-tighter border-l-4 sm:border-l-8 border-[#ecc805] pl-4 sm:pl-6 leading-tight">
                            Хидроизолация на покриви Пловдив и страната
                        </h2>
                        {renderGrid(hydroServices)}
                    </div>
                </div>
            </section>

            <section className="py-16 sm:py-24 bg-white border-t border-slate-100">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-4xl mx-auto bg-slate-900 rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-16 md:p-20 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#ecc805]/10 rounded-full blur-[80px] translate-x-1/4 translate-y-1/4"></div>
                        <h3 className="text-2xl sm:text-4xl md:text-5xl font-black mb-6 sm:mb-8 uppercase tracking-tighter leading-tight">
                            Искате ли да ви изготвим <br className="hidden sm:block" />
                            <span className="text-[#ecc805]">оферта по телефона?</span>
                        </h3>
                        <p className="text-slate-400 text-sm sm:text-lg mb-8 sm:mb-12 font-medium max-w-xl mx-auto">
                            Спестете време и получете професионална консултация веднага за всяка точка на България.
                        </p>
                        <a 
                            href="tel:+359892041499" 
                            className="inline-flex items-center justify-center gap-3 sm:gap-4 bg-[#ecc805] text-black px-8 py-4 sm:px-12 sm:py-6 rounded-2xl font-black text-lg sm:text-2xl hover:scale-105 transition-all shadow-xl active:scale-95"
                        >
                            <Phone className="w-6 h-6 sm:w-8 h-8" />
                            ОБАДЕТЕТЕ НИ СЕ!
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
