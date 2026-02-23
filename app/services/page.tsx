
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import { 
    Hammer, 
    Droplets, 
    Construction, 
    Wind, 
    Home, 
    ShieldCheck, 
    Phone, 
    ArrowRight,
    CheckCircle2
} from 'lucide-react';

export const metadata: Metadata = {
    title: "Услуги за ремонт на покриви София, Варна, Бургас, Пловдив | ИРИС БИЛД",
    description: "Професионални услуги за ремонт на покриви, хидроизолация, изграждане на нови покриви и тенекеджийски услуги. Работим в София и цялата страна с 15г. гаранция.",
    keywords: ["услуги ремонт на покриви", "хидроизолация софия", "изграждане на покрив варна", "тенекеджийски услуги бургас", "ремонт на покриви пловдив"],
};

const SERVICES = [
    {
        title: "Ремонт на Покриви",
        icon: Hammer,
        description: "Цялостен ремонт на стари покриви, пренареждане на керемиди, подмяна на греди и почистване на улуци.",
        features: ["Пренареждане на керемиди", "Смяна на скара", "Почистване на кал и отпадъци", "Подмяна на изгнили греди"],
        link: "/ceni",
        image: "https://picsum.photos/seed/repair/600/400"
    },
    {
        title: "Хидроизолация",
        icon: Droplets,
        description: "Висококачествена хидроизолация за плоски и скатни покриви, тераси и основи с газопламъчно лепене.",
        features: ["Газопламъчно лепене", "Течна гума", "Полагане на воалит", "Изолация на бордови ламарини"],
        link: "/ceni",
        image: "https://picsum.photos/seed/hydro/600/400"
    },
    {
        title: "Нови Покриви",
        icon: Construction,
        description: "Изграждане на изцяло нови покривни конструкции от дърво или метал с най-съвременни материали.",
        features: ["Дървени конструкции", "Метални керемиди", "Дифузно фолио", "Сух монтаж на капаци"],
        link: "/ceni",
        image: "https://picsum.photos/seed/newroof/600/400"
    },
    {
        title: "Тенекеджийски Услуги",
        icon: Wind,
        description: "Професионално обшиване на комини, капандури, улуци и водосточни тръби за перфектно отвеждане на водата.",
        features: ["Обшиване на комини", "Монтаж на улуци", "Надулучни поли", "Казанчета и водостоци"],
        link: "/ceni",
        image: "https://picsum.photos/seed/metal/600/400"
    },
    {
        title: "Надстройка на Тавани",
        icon: Home,
        description: "Увеличаване на жилищното пространство чрез повдигане на покрива и изграждане на модерни тавански помещения.",
        features: ["Повдигане на нива", "Топлоизолация", "Монтаж на гипсокартон", "Покривни прозорци"],
        link: "/ceni",
        image: "https://picsum.photos/seed/attic/600/400"
    },
    {
        title: "Аварийни Ремонти",
        icon: ShieldCheck,
        description: "Бърза реакция при течове и бури. Отстраняваме проблема в рамките на 24 часа за София и региона.",
        features: ["Спиране на течове", "Временни покрития", "Спешна инспекция", "Експресна оферта"],
        link: "/kontakti",
        image: "https://picsum.photos/seed/emergency/600/400"
    }
];

export default function ServicesPage() {
    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            {/* Services Hero Section */}
            <div className="pt-32 pb-20 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#efc802]/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-black tracking-widest uppercase text-[#efc802] mb-6">Какво правим най-добре</span>
                    <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4">
                        Професионални Покривни Услуги
                    </h1>
                    <p className="text-slate-400 text-lg font-medium max-w-2xl mx-auto">
                        Ние предлагаме комплексни решения за вашия покрив в София, Пловдив, Варна, Бургас и цяла България.
                    </p>
                </div>
            </div>

            {/* Detailed Services Grid */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
                        {SERVICES.map((service, idx) => (
                            <div key={idx} className="bg-white rounded-[3rem] overflow-hidden shadow-xl border border-slate-100 group flex flex-col hover:shadow-2xl transition-all duration-500">
                                <div className="aspect-[16/10] overflow-hidden relative">
                                    <img 
                                        src={service.image} 
                                        alt={service.title} 
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                                        data-ai-hint="roofing repair service"
                                    />
                                    <div className="absolute top-6 left-6">
                                        <div className="bg-[#efc802] text-black p-4 rounded-2xl shadow-lg">
                                            <service.icon className="w-6 h-6" />
                                        </div>
                                    </div>
                                </div>
                                <div className="p-10 flex flex-col flex-grow">
                                    <h3 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tighter leading-tight group-hover:text-[#efc802] transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="text-slate-500 font-medium mb-8 leading-relaxed">
                                        {service.description}
                                    </p>
                                    <ul className="space-y-3 mb-10">
                                        {service.features.map((feature, fIdx) => (
                                            <li key={fIdx} className="flex items-center gap-3 text-sm font-black uppercase text-slate-700 tracking-tight">
                                                <CheckCircle2 className="w-4 h-4 text-[#efc802]" /> {feature}
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="mt-auto">
                                        <a 
                                            href={service.link} 
                                            className="inline-flex items-center gap-2 text-slate-900 font-black text-sm uppercase tracking-widest hover:text-[#efc802] transition-colors"
                                        >
                                            Повече информация <ArrowRight className="w-5 h-5" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* High-Conversion CTA Section */}
            <section className="pb-24">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-5xl mx-auto bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#efc802]/10 rounded-full blur-[100px] translate-x-1/4 translate-y-1/4"></div>
                        
                        <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-black tracking-widest uppercase text-[#efc802] mb-8">Имате нужда от помощ?</span>
                        <h3 className="text-3xl md:text-5xl font-black mb-8 uppercase tracking-tighter leading-tight">
                            Потърсете ни за <br />
                            <span className="text-[#efc802]">експресен оглед</span>
                        </h3>
                        <p className="text-slate-400 text-lg mb-12 font-medium max-w-xl mx-auto leading-relaxed">
                            Нашите майстори са на ваше разположение в София, Пловдив, Варна, Бургас и страната. Обадете се сега!
                        </p>
                        
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                            <a 
                                href="tel:+359892041499" 
                                className="w-full sm:w-auto flex items-center justify-center gap-4 bg-[#efc802] text-black px-12 py-6 rounded-2xl font-black text-2xl hover:scale-105 transition-all shadow-xl active:scale-95"
                            >
                                <Phone className="w-8 h-8" />
                                0892 041 499
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
