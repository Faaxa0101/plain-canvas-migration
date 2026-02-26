
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CheckCircle2, Phone } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Цени за ремонт на покриви София, Варна, Бургас - Актуални 2026",
    description: "Вижте нашите актуални цени за ремонт на покриви в София, Варна, Бургас, Пловдив и цяла България. Най-добро съотношение цена-качество con гаранция.",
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
            image: "/images/pokrivi-ceni-1.jpg",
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
            image: "/images/pokrivi-ceni-2.jpg",
            highlight: true,
            features: [
                "Разкриване на покрива",
                "Почистване на кал",
                "Дифузно фолио (дишаща мембрана)",
                "Наковаване на летви",
                "Нареждане на керемиди",
                "Измазване на капаци con вароцимент",
                "Транспортиране на отпадъци"
            ]
        },
        {
            title: "РЕМОНТ С КЕРЕМИДИ. ВАРИАНТ III",
            image: "/images/pokrivi-ceni-3.jpg",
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
            image: "/images/pokrivi-ceni-4.jpg",
            highlight: true,
            features: [
                "Демонтаж на стара конструкция",
                "Изграждане до дъсчена ламперия",
                "Покриване con нови керемиди",
                "Сух монтаж на билни капаци"
            ]
        },
        {
            title: "ТЕНЕКЕДЖИЙСКИ УСЛУГИ",
            image: "/images/pokrivi-ceni-5.jpg",
            features: [
                "Обшиване на капандури",
                "Обшиване на комини",
                "Обшиване на бордове",
                "Подулучни и надулучни поли"
            ]
        },
        {
            title: "НАДСТРОЙКА НА ТАВАНИ",
            image: "/images/pokrivi-ceni-6.jpg",
            features: [
                "Монтаж на стиропор и дюбели",
                "Шпакловка con мрежа",
                "Дълбокопроникващ грунд",
                "Финишна шпакловка и мазилка"
            ]
        }
    ];

    const hydroServices = [
        {
            title: "ХИДРОИЗОЛАЦИЯ. ВАРИАНТ I",
            image: "/images/pokrivi-ceni-7.jpg",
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
            image: "/images/pokrivi-ceni-8.jpg",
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
            image: "/images/pokrivi-ceni-9.jpg",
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
                <div 
                    key={idx} 
                    className={`group relative flex flex-col rounded-[2.5rem] overflow-hidden border transition-all duration-500 hover:shadow-2xl ${
                        service.highlight 
                        ? 'bg-slate-900 border-slate-800 text-white shadow-xl scale-105 z-10' 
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
                    <div className="p-8 flex flex-col flex-grow">
                        <h4 className="text-xl font-black mb-6 uppercase tracking-tighter leading-tight">
                            {service.title}
                        </h4>
                        <ul className="space-y-3 mb-8 flex-grow">
                            {service.features.map((feature: string, fIdx: number) => (
                                <li key={fIdx} className="flex items-start gap-3 text-sm font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-[#ecc805] shrink-0 mt-0.5" />
                                    <span className={service.highlight ? 'text-slate-300' : 'text-slate-600'}>
                                        {feature}
                                    </span>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-auto space-y-4">
                            <div className={`p-4 rounded-2xl text-center ${service.highlight ? 'bg-white/5 border border-white/10' : 'bg-slate-50 border border-slate-100'}`}>
                                <span className={`block text-[10px] font-black uppercase tracking-widest mb-1 ${service.highlight ? 'text-[#ecc805]' : 'text-slate-500'}`}>
                                    Специално предложение
                                </span>
                                <span className="text-lg font-black uppercase">Имаме топ цена за теб</span>
                            </div>
                            <a 
                                href="tel:+359892041499" 
                                className="flex items-center justify-center gap-3 bg-[#ecc805] text-black w-full py-5 rounded-2xl font-black text-sm hover:scale-[1.02] transition-all shadow-lg active:scale-95"
                            >
                                <Phone className="w-5 h-5" />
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

            <div className="pt-24 pb-20 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#ecc805]/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <h1 className="text-4xl md:text-6xl font-black text-white text-center uppercase tracking-tighter mb-4">
                        Цени за Ремонт на Покриви
                    </h1>
                    <p className="text-[#ecc805] text-center font-black tracking-[0.2em] uppercase text-xs">
                        Най-добрите цени за София, Варна, Бургас и цяла България
                    </p>
                </div>
            </div>

            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="mb-20">
                        <h2 className="text-3xl font-black text-slate-900 mb-12 uppercase tracking-tighter border-l-8 border-[#ecc805] pl-6">
                            Ремонт на покриви София - Цени con керемиди
                        </h2>
                        {renderGrid(roofRepairServices)}
                    </div>

                    <div className="mb-20">
                        <h2 className="text-3xl font-black text-slate-900 mb-12 uppercase tracking-tighter border-l-8 border-[#ecc805] pl-6">
                            Изграждане на покриви Варна и Бургас
                        </h2>
                        {renderGrid(specializedServices)}
                    </div>

                    <div className="mb-20">
                        <h2 className="text-3xl font-black text-slate-900 mb-12 uppercase tracking-tighter border-l-8 border-[#ecc805] pl-6">
                            Хидроизолация на покриви Пловдив и страната
                        </h2>
                        {renderGrid(hydroServices)}
                    </div>
                </div>
            </section>

            <section className="py-24 bg-white border-t border-slate-100">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-4xl mx-auto bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#ecc805]/10 rounded-full blur-[80px] translate-x-1/4 translate-y-1/4"></div>
                        <h3 className="text-3xl md:text-5xl font-black mb-8 uppercase tracking-tighter leading-tight">
                            Искате ли да ви изготвим <br />
                            <span className="text-[#ecc805]">оферта по телефона?</span>
                        </h3>
                        <p className="text-slate-400 text-lg mb-12 font-medium max-w-xl mx-auto">
                            Спестете време и получете професионална консултация веднага за всяка точка на България.
                        </p>
                        <a 
                            href="tel:+359892041499" 
                            className="inline-flex items-center gap-4 bg-[#ecc805] text-black px-12 py-6 rounded-2xl font-black text-2xl hover:scale-105 transition-all shadow-xl active:scale-95"
                        >
                            <Phone className="w-8 h-8" />
                            ОБАДЕТЕТЕ НИ СЕ!
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
