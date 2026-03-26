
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
    title: "Услуги за Ремонт на Покриви София, Пловдив, Варна, Бургас | ИРИС БИЛД",
    description: "Професионални услуги за ремонт на покриви, хидроизолация и изграждане на нови покриви. Пълен списък с услуги за София и цялата страна с 15г. гаранция.",
    keywords: ["услуги ремонт на покриви", "ремонт на покриви софия", "хидроизолация цени", "изграждане на покриви пловдив"],
};

const SERVICES = [
    {
        slug: "remont-na-pokrivi",
        title: "Ремонт на Покриви",
        icon: Hammer,
        description: "Цялостен ремонт на стари покриви, пренареждане на керемиди, подмяна на греди и почистване на улуци.",
        features: ["Пренареждане на керемиди", "Смяна на скара", "Почистване на кал", "Подмяна на греди"],
        image: "https://i.ibb.co/gFP32yXN/Gemini-Generated-Image-i1yem2i1yem2i1ye.png"
    },
    {
        slug: "hidroizolacia",
        title: "Хидроизолация",
        icon: Droplets,
        description: "Висококачествена хидроизолация за плоски и скатни покриви с италиански и чешки воалит.",
        features: ["Газопламъчно лепене", "Течна гума", "Изолация на бордове", "Ремонт на тераси"],
        image: "https://i.ibb.co/Y4VpWJMY/Gemini-Generated-Image-v693hlv693hlv693.png"
    },
    {
        slug: "novi-pokrivi",
        title: "Нови Покриви",
        icon: Construction,
        description: "Изграждане на изцяло нови покривни конструкции от дърво или метал с най-съвременни материали.",
        features: ["Дървени конструкции", "Метални керемиди", "Дифузно фолио", "Битумни шиндли"],
        image: "https://i.ibb.co/35XdVJFX/Gemini-Generated-Image-k8g4yjk8g4yjk8g4.png"
    },
    {
        slug: "tenekedjiiski-uslugi",
        title: "Тенекеджийски Услуги",
        icon: Wind,
        description: "Професионално обшиване на комини, капандури, улуци и водосточни тръби.",
        features: ["Обшиване на комини", "Монтаж на улуци", "Надулучни поли", "Казанчета"],
        image: "https://i.ibb.co/ksTQ26zq/image.png"
    },
    {
        slug: "nadstroika-na-tavani",
        title: "Надстройка на Тавани",
        icon: Home,
        description: "Увеличаване на жилищното пространство чрез повдигане на нива и изграждане на тавански стаи.",
        features: ["Повдигане на покрива", "Топлоизолация", "Гипсокартон", "Покривни прозорци"],
        image: "https://i.ibb.co/XxDmhzrB/Gemini-Generated-Image-9gh9989gh9989gh9.png"
    },
    {
        slug: "avariini-remonti",
        title: "Аварийни Ремонти",
        icon: ShieldCheck,
        description: "Бърза реакция при течове и бури. Отстраняваме проблема до 24 часа.",
        features: ["Спиране на течове", "Спешна инспекция", "Временни покрития", "Експресна оферта"],
        image: "https://i.ibb.co/VphR6hPd/Gemini-Generated-Image-hhvprehhvprehhvp.png"
    }
];

export default function ServicesPage() {
    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            <div className="pt-28 sm:pt-32 pb-16 sm:pb-24 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-[#efc802]/10 rounded-full blur-[80px] sm:blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] sm:text-[10px] font-black tracking-widest uppercase text-[#efc802] mb-6">Нашите Експертизи</span>
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4 leading-tight">
                        Професионални Услуги за Ремонт на Покриви и Хидроизолация
                    </h1>
                    <p className="text-slate-400 text-sm sm:text-lg font-medium max-w-2xl mx-auto">
                        Комплексни решения за вашия покрив в София, Пловдив, Варна, Бургас и страната. Качество без компромис!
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

            <Footer />
        </div>
    );
}
