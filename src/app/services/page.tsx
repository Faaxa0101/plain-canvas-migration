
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
    CheckCircle2,
    HardHat,
    Zap,
    Award,
    Check
} from 'lucide-react';

export const metadata: Metadata = {
    title: "Услуги за Ремонт на Покриви 2026 - София, Пловдив, Варна, Бургас | ИРИС БИЛД",
    description: "Вижте пълния списък с професионални услуги за ремонт на покриви, хидроизолация и изграждане на нови покриви. Експертно качество с 15г. гаранция в цяла България.",
    keywords: ["услуги ремонт на покриви", "ремонт на покриви софия", "хидроизолация цени", "изграждане на покриви пловдив", "тенекеджийски услуги варна", "ремонт на покриви бургас"],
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

            {/* MASSIVE SEO SECTION */}
            <section className="py-24 bg-white border-t border-slate-100">
                <div className="container mx-auto px-4">
                    <div className="max-w-5xl mx-auto">
                        <div className="mb-20">
                            <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter mb-10 leading-tight border-l-8 border-[#efc802] pl-8">
                                Експертно Ръководство за <span className="text-[#efc802]">Ремонт на Покриви</span> и Хидроизолация 2026
                            </h2>
                            <div className="prose prose-slate prose-lg max-w-none text-slate-600 font-medium leading-relaxed space-y-10">
                                <p className="text-xl font-bold text-slate-900 leading-relaxed">
                                    ИРИС БИЛД ИНЖЕНЕРИНГ утвърждава стандартите за качество в строителния сектор в България. Нашата мисия е да предоставим на клиентите в <strong>София</strong>, <strong>Пловдив</strong>, <strong>Варна</strong> и <strong>Бургас</strong> не просто ремонт, а инженерингово решение с доживотна стойност. Професионалният <strong>ремонт на покриви</strong> е инвестиция, която пази Вашето имущество от атмосферните влияния.
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
                                    <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
                                        <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-6 flex items-center gap-3">
                                            <HardHat className="text-[#efc802] w-8 h-8" /> Технически Стандарти
                                        </h3>
                                        <p className="mb-6">
                                            Всеки <strong>ремонт на покриви</strong>, извършен от нашите сертифицирани екипи, включва внедряването на двойна летвена скара и паропропускливи мембрани от ново поколение. Този процес осигурява оптимална вентилация под керемидите, предотвратявайки конденз и гниене на дървената конструкция в райони като <strong>Плевен</strong> и <strong>Самоков</strong>.
                                        </p>
                                        <ul className="space-y-4">
                                            <li className="flex items-start gap-3 text-sm font-black uppercase text-slate-800">
                                                <Check className="text-[#efc802] w-5 h-5 shrink-0 mt-0.5" /> Полагане на 140гр/кв.м дифузно фолио
                                            </li>
                                            <li className="flex items-start gap-3 text-sm font-black uppercase text-slate-800">
                                                <Check className="text-[#efc802] w-5 h-5 shrink-0 mt-0.5" /> Използване на импрегниран сух дървен материал
                                            </li>
                                            <li className="flex items-start gap-3 text-sm font-black uppercase text-slate-800">
                                                <Check className="text-[#efc802] w-5 h-5 shrink-0 mt-0.5" /> Механично укрепване на крайни елементи
                                            </li>
                                        </ul>
                                    </div>

                                    <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
                                        <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-6 flex items-center gap-3">
                                            <Droplets className="text-[#efc802] w-8 h-8" /> Интелигентна Хидроизолация
                                        </h3>
                                        <p className="mb-6">
                                            Влагата е най-големият враг на сградата. Нашата <strong>хидроизолация на покриви</strong> е проектирана да издържа на екстремни температури от -20°C до +80°C. Използваме SBS-модифициран воалит с висока еластичност и UV защита, което е идеално за климата в <strong>Хасково</strong>, <strong>Ямбол</strong> и <strong>Стара Загора</strong>.
                                        </p>
                                        <ul className="space-y-4">
                                            <li className="flex items-start gap-3 text-sm font-black uppercase text-slate-800">
                                                <Check className="text-[#efc802] w-5 h-5 shrink-0 mt-0.5" /> Двуслойно газопламъчно лепене
                                            </li>
                                            <li className="flex items-start gap-3 text-sm font-black uppercase text-slate-800">
                                                <Check className="text-[#efc802] w-5 h-5 shrink-0 mt-0.5" /> Армирани битумни мембрани (4.5кг+)
                                            </li>
                                            <li className="flex items-start gap-3 text-sm font-black uppercase text-slate-800">
                                                <Check className="text-[#efc802] w-5 h-5 shrink-0 mt-0.5" /> Безшевни решения с течна гума
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="mt-16 bg-slate-900 p-10 sm:p-16 rounded-[3rem] text-white relative overflow-hidden shadow-2xl">
                                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#efc802]/5 rounded-full blur-[100px]"></div>
                                    <h3 className="text-2xl sm:text-3xl font-black text-[#efc802] uppercase tracking-widest mb-8 text-center">Защо да изберете ИРИС БИЛД за Вашата област?</h3>
                                    <p className="text-slate-300 mb-10 text-center text-lg leading-relaxed">
                                        Независимо дали се нуждаете от <strong>ремонт на покриви в София</strong>, Сливен или Русе, ние гарантираме мобилност и експресна реакция. Нашите над 2100 успешно завършени обекта са доказателство за доверието, което клиентите ни гласуват. Предлагаме директни цени от изпълнител, писмена гаранция от 15 години и легитимен договор за всяка услуга. Не губете време и пари с несигурни бригади – заложете на професионализма.
                                    </p>
                                    <div className="flex flex-wrap justify-center gap-10">
                                        <div className="text-center">
                                            <div className="text-3xl font-black text-[#efc802] mb-1">15г.</div>
                                            <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Гаранция</div>
                                        </div>
                                        <div className="text-center border-x border-white/10 px-10">
                                            <div className="text-3xl font-black text-[#efc802] mb-1">24ч.</div>
                                            <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Оглед</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-3xl font-black text-[#efc802] mb-1">100%</div>
                                            <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Коректност</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-16 text-slate-600">
                                    <h4 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-6">Професионална Консултация и Оферта</h4>
                                    <p>
                                        Вижте нашите актуални <a href="/ceni" className="text-[#efc802] font-black underline">ЦЕНИ</a> за ремонт на покриви и се свържете с нас още днес. Ние обслужваме и по-малки населени места като <strong>Дупница</strong>, <strong>Казанлък</strong> и <strong>Асеновград</strong> с гарантирано качество и същите високи стандарти за работа. Покривът е най-важната част от Вашия дом – доверете го на експертите.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="pb-16 sm:pb-24 bg-white">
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
