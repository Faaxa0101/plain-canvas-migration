
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CheckCircle2, Phone } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Цени за ремонт на покриви София, Варна, Бургас - Актуални 2026",
    description: "Вижте нашите актуални цени за ремонт на покриви в София, Варна, Бургас, Пловдив и цяла България. Най-добро съотношение цена-качество с гаранция.",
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
                "Битумен грунд за основата",
                "Полагане на усилен воалит (4мм)",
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
                    <div className="p-8 flex flex-col flex-grow">
                        <h4 className="text-xl font-black mb-6 uppercase tracking-tighter leading-tight">
                            {service.title}
                        </h4>
                        <ul className="space-y-3 mb-8 flex-grow">
                            {service.features.map((feature: string, fIdx: number) => (
                                <li key={fIdx} className="flex items-start gap-3 text-sm font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-[#efc802] shrink-0 mt-0.5" />
                                    <span className={service.highlight ? 'text-slate-300' : 'text-slate-600'}>
                                        {feature}
                                    </span>
                                </li>
                            ))}
                        </ul>
                        <a 
                            href="tel:+359892041499" 
                            className="flex items-center justify-center gap-3 bg-[#efc802] text-black w-full py-5 rounded-2xl font-black text-sm hover:scale-[1.02] transition-all shadow-lg active:scale-95 uppercase tracking-widest"
                        >
                            <Phone className="w-5 h-5" />
                            ОБАДИ СЕ СЕГА
                        </a>
                    </div>
                </div>
            ))}
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            <div className="pt-32 pb-20 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#efc802]/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl sm:text-6xl font-black text-white uppercase tracking-tighter mb-4 leading-tight">
                        Цени за Ремонт на Покриви
                    </h1>
                    <p className="text-[#efc802] font-black tracking-[0.2em] uppercase text-xs">
                        Най-добрите цени за София, Варна, Бургас и страната
                    </p>
                </div>
            </div>

            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="mb-20">
                        <h2 className="text-3xl font-black text-slate-900 mb-12 uppercase tracking-tighter border-l-8 border-[#efc802] pl-6 leading-tight">
                            Ремонт на покриви София - Цени с керемиди
                        </h2>
                        {renderGrid(roofRepairServices)}
                    </div>

                    <div>
                        <h2 className="text-3xl font-black text-slate-900 mb-12 uppercase tracking-tighter border-l-8 border-[#efc802] pl-6 leading-tight">
                            Хидроизолация на покриви Пловдив и страната
                        </h2>
                        {renderGrid(hydroServices)}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
