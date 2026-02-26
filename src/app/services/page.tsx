import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import Link from 'next/link';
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
    title: "Услуги за ремонт на покриви София, Пловдив, Варна, Бургас | ИРИС БИЛД",
    description: "Професионални комплексни услуги за ремонт на покриви, хидроизолация и изграждане на нови покриви. Пълен списък с услуги за София и цялата страна с 15г. гаранция.",
    keywords: ["услуги ремонт на покриви", "ремонт на покриви софия", "хидроизолация цени", "изграждане на покриви пловдив"],
};

const SERVICES = [
    {
        slug: "remont-na-pokrivi",
        title: "Ремонт на Покриви",
        icon: Hammer,
        description: "Цялостен ремонт на стари покриви, пренареждане на керемиди, подмяна на греди и почистване на улуци.",
        features: ["Пренареждане на керемиди", "Смяна на скара", "Почистване на кал", "Подмяна на греди"],
        image: "https://picsum.photos/seed/repair-1/600/400"
    },
    {
        slug: "hidroizolacia",
        title: "Хидроизолация",
        icon: Droplets,
        description: "Висококачествена хидроизолация за плоски и скатни покриви с италиански и чешки воалит.",
        features: ["Газопламъчно лепене", "Течна гума", "Изолация на бордове", "Ремонт на тераси"],
        image: "https://picsum.photos/seed/hydro-1/600/400"
    },
    {
        slug: "novi-pokrivi",
        title: "Нови Покриви",
        icon: Construction,
        description: "Изграждане на изцяло нови покривни конструкции от дърво или метал с най-съвременни материали.",
        features: ["Дървени конструкции", "Метални керемиди", "Дифузно фолио", "Битумни шиндли"],
        image: "https://picsum.photos/seed/new-1/600/400"
    },
    {
        slug: "tenekedjiiski-uslugi",
        title: "Тенекеджийски Услуги",
        icon: Wind,
        description: "Професионално обшиване на комини, капандури, улуци and водосточни тръби.",
        features: ["Обшиване на комини", "Монтаж на улуци", "Надулучни поли", "Казанчета"],
        image: "https://picsum.photos/seed/metal-1/600/400"
    },
    {
        slug: "nadstroika-na-tavani",
        title: "Надстройка на Тавани",
        icon: Home,
        description: "Увеличаване на жилищното пространство чрез повдигане на нива и изграждане на тавански стаи.",
        features: ["Повдигане на покрива", "Топлоизолация", "Гипсокартон", "Покривни прозорци"],
        image: "https://picsum.photos/seed/attic-1/600/400"
    },
    {
        slug: "avariini-remonti",
        title: "Аварийни Ремонти",
        icon: ShieldCheck,
        description: "Бърза реакция при течове и бури. Отстраняваме проблема до 24 часа.",
        features: ["Спиране на течове", "Спешна инспекция", "Временни покрития", "Експресна оферта"],
        image: "https://picsum.photos/seed/emergency-1/600/400"
    }
];

export default function ServicesPage() {
    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            {/* Page Header - Increased top padding significantly for mobile */}
            <div className="pt-32 sm:pt-32 pb-16 sm:pb-24 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-[#efc802]/10 rounded-full blur-[80px] sm:blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] sm:text-[10px] font-black tracking-widest uppercase text-[#efc802] mb-6">Нашите Експертизи</span>
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4 leading-tight">
                        Пълен Спектър Покривни Услуги
                    </h1>
                    <p className="text-slate-400 text-sm sm:text-lg font-medium max-w-2xl mx-auto">
                        Професионални решения за вашия дом или бизнес в София, Пловдив, Варна, Бургас и цялата страна.
                    </p>
                </div>
            </div>

            <section className="py-12 sm:py-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                        {SERVICES.map((service) => (
                            <div key={service.slug} className="bg-white rounded-[2rem] sm:rounded-[3rem] overflow-hidden shadow-xl border border-slate-100 group flex flex-col hover:shadow-2xl transition-all duration-500">
                                <Link href={`/services/${service.slug}`} className="block aspect-[16/10] overflow-hidden relative">
                                    <img 
                                        src={service.image} 
                                        alt={service.title} 
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                                    />
                                    <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
                                        <div className="bg-[#efc802] text-black p-3 sm:p-4 rounded-xl sm:rounded-2xl shadow-lg">
                                            <service.icon className="w-5 h-5 sm:w-6 h-6" />
                                        </div>
                                    </div>
                                </Link>
                                <div className="p-8 sm:p-10 flex flex-col flex-grow">
                                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-4 sm:mb-6 uppercase tracking-tighter leading-tight group-hover:text-[#efc802] transition-colors">
                                        <Link href={`/services/${service.slug}`}>{service.title}</Link>
                                    </h3>
                                    <p className="text-slate-500 text-sm sm:text-base font-medium mb-6 sm:mb-8 leading-relaxed">
                                        {service.description}
                                    </p>
                                    <ul className="space-y-2 sm:space-y-3 mb-8 sm:mb-10">
                                        {service.features.map((feature, fIdx) => (
                                            <li key={fIdx} className="flex items-center gap-3 text-[11px] sm:text-sm font-black uppercase text-slate-700 tracking-tight">
                                                <CheckCircle2 className="w-4 h-4 text-[#efc802] shrink-0" /> {feature}
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="mt-auto">
                                        <Link 
                                            href={`/services/${service.slug}`} 
                                            className="inline-flex items-center gap-2 text-slate-900 font-black text-xs sm:text-sm uppercase tracking-widest hover:text-[#efc802] transition-colors"
                                        >
                                            Прочети повече <ArrowRight className="w-4 h-4 sm:w-5 h-5" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="pb-16 sm:pb-24">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-5xl mx-auto bg-slate-900 rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-16 md:p-20 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute bottom-0 right-0 w-64 sm:w-80 h-64 sm:h-80 bg-[#efc802]/10 rounded-full blur-[80px] sm:blur-[100px] translate-x-1/4 translate-y-1/4"></div>
                        <h3 className="text-2xl sm:text-4xl md:text-5xl font-black mb-6 sm:mb-8 uppercase tracking-tighter leading-tight">
                            Нуждаете се от <br className="hidden sm:block" />
                            <span className="text-[#efc802]">безплатен оглед?</span>
                        </h3>
                        <p className="text-slate-400 text-sm sm:text-lg mb-8 sm:mb-12 font-medium max-w-xl mx-auto">
                            Свържете се с нас днес за професионална консултация и оферта в София, Пловдив, Варна и цяла България.
                        </p>
                        <a 
                            href="tel:+359892041499" 
                            className="inline-flex items-center justify-center gap-3 bg-[#efc802] text-black px-8 py-4 sm:px-12 sm:py-6 rounded-2xl font-black text-lg sm:text-2xl hover:scale-105 transition-all shadow-xl active:scale-95"
                        >
                            <Phone className="w-6 h-6 sm:w-8 h-8" />
                            0892 041 499
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
