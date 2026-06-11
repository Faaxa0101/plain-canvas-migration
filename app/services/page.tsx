
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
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
    Check,
    Wrench
} from 'lucide-react';

export const metadata: Metadata = {
    title: "Услуги за Ремонт на Покриви 2026 - София, Пловдив, Варна, Бургас | ИРИС БИЛД",
    description: "Вижте пълния списък с професионални услуги за ремонт на покриви, хидроизолация и изграждане на нови покриви. Експертно качество с 15г. гаранция в цяла България.",
    keywords: ["услуги ремонт на покриви", "ремонт на покриви софия", "хидроизолация цени", "изграждане на покриви пловдив", "тенекеджийски услуги варна", "ремонт на покриви бургас", "частичен ремонт на покриви"],
    alternates: {
        canonical: 'https://pokrivniteremonti.com/services',
    },
    openGraph: {
        title: "Услуги за Ремонт на Покриви 2026 - София, Пловдив, Варна, Бургас | ИРИС БИЛД",
        description: "Вижте пълния списък с професионални услуги за ремонт на покриви, хидроизолация и изграждане на нови покриви. Експертно качество с 15г. гаранция в цяла България.",
        url: 'https://pokrivniteremonti.com/services',
        siteName: 'Покривни Ремонти | ИРИС БИЛД',
        locale: 'bg_BG',
        type: 'website',
        images: [{ url: 'https://pokrivniteremonti.com/og-image.jpg', width: 1200, height: 630, alt: 'Услуги за ремонт на покриви ИРИС БИЛД' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: "Услуги за Ремонт на Покриви | ИРИС БИЛД",
        description: "Ремонт на покриви, хидроизолация и изграждане на нови покриви с 15г. гаранция.",
        images: ['https://pokrivniteremonti.com/og-image.jpg'],
    },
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
        slug: "chastichen-remont-na-pokrivi",
        title: "Частичен Ремонт",
        icon: Wrench,
        description: "Локализирано отстраняване на течове, кърпене на хидроизолация и подмяна на счупени керемиди.",
        features: ["Спиране на течове", "Подмяна на керемиди", "Кърпене на воалит", "Ремонт на капаци"],
        image: "https://i.ibb.co/HDR4pdgT/2020-4.jpg"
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
                        Услуги за Ремонт на Покриви и Хидроизолация
                    </h1>
                    <p className="text-slate-400 text-sm sm:text-lg font-medium max-w-2xl mx-auto">
                        Комплексни решения за вашия покрив в София, Пловдив, Варна, Бургас и цялата страна. Качество без компромис!
                    </p>
                </div>
            </div>

            <section className="py-12 sm:py-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                        {SERVICES.map((service) => (
                            <div key={service.slug} className="bg-white rounded-[2rem] sm:rounded-[3rem] overflow-hidden shadow-xl border border-slate-100 group flex flex-col hover:shadow-2xl transition-all duration-500">
                                <Link href={`/services/${service.slug}`} className="block aspect-[16/10] overflow-hidden relative">
                                    <Image
                                        src={service.image}
                                        alt={service.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        loading="lazy"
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
                                Пълно Техническо Ръководство за <span className="text-[#efc802]">Ремонт на Покриви</span> в България
                            </h2>
                            <div className="prose prose-slate prose-lg max-w-none text-slate-600 font-medium leading-relaxed space-y-10">
                                <p className="text-xl font-bold text-slate-900 leading-relaxed">
                                    Когато става въпрос за <strong>ремонт на покриви в София</strong>, Пловдив или който и да е друг голям град, изборът на правилната технология е критичен. В ИРИС БИЛД ИНЖЕНЕРИНГ прилагаме инженерингов подход, който гарантира, че Вашият покрив ще издържи десетилетия без нужда от повторна намеса. Нашата експертиза обхваща всички аспекти на покривните системи – от дървената конструкция до финалното покритие и <a href="/services/hidroizolacia" className="text-[#efc802] font-black underline">хидроизолацията на покрива</a>.
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
                                    <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
                                        <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-6 flex items-center gap-3">
                                            <HardHat className="text-[#efc802] w-8 h-8" /> Технология на изпълнение
                                        </h3>
                                        <p className="mb-6">
                                            Модерният <strong>ремонт на покриви</strong> изисква внедряване на вентилационни системи под керемидите. Ние задължително изграждаме т.нар. „двойна летвена скара“, която позволява на въздуха да циркулира свободно. Този процес предотвратява конденз, който е основната причина за гниене на дървените греди в райони с висока влажност като <strong>Варна</strong> и <strong>Бургас</strong>.
                                        </p>
                                        <ul className="space-y-4">
                                            <li className="flex items-start gap-3 text-sm font-black uppercase text-slate-800">
                                                <Check className="text-[#efc802] w-5 h-5 shrink-0 mt-0.5" /> Полагане на 140гр/кв.м паропропусклива мембрана
                                            </li>
                                            <li className="flex items-start gap-3 text-sm font-black uppercase text-slate-800">
                                                <Check className="text-[#efc802] w-5 h-5 shrink-0 mt-0.5" /> Монтаж на контралетви за вертикална вентилация
                                            </li>
                                            <li className="flex items-start gap-3 text-sm font-black uppercase text-slate-800">
                                                <Check className="text-[#efc802] w-5 h-5 shrink-0 mt-0.5" /> Механично фиксиране на билни капаци със скоби
                                            </li>
                                        </ul>
                                    </div>

                                    <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
                                        <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-6 flex items-center gap-3">
                                            <Zap className="text-[#efc802] w-8 h-8" /> Висококачествени Материали
                                        </h3>
                                        <p className="mb-6">
                                            Изборът на материал определя продължителността на живота на Вашия дом. Ние работим само с доказани марки като <strong>Bramac</strong>, <strong>Tondach</strong> и <strong>General Membrane</strong>. За плоски покриви в индустриалните зони на <strong>Пловдив</strong> и <strong>Русе</strong>, залагаме на SBS-модифицирани битуми, които не губят еластичността си при температури от -20°C до +100°C.
                                        </p>
                                        <ul className="space-y-4">
                                            <li className="flex items-start gap-3 text-sm font-black uppercase text-slate-800">
                                                <Check className="text-[#efc802] w-5 h-5 shrink-0 mt-0.5" /> Използване на импрегниран дървен материал
                                            </li>
                                            <li className="flex items-start gap-3 text-sm font-black uppercase text-slate-800">
                                                <Check className="text-[#efc802] w-5 h-5 shrink-0 mt-0.5" /> Двуслойно газопламъчно лепене на воалит
                                            </li>
                                            <li className="flex items-start gap-3 text-sm font-black uppercase text-slate-800">
                                                <Check className="text-[#efc802] w-5 h-5 shrink-0 mt-0.5" /> Тенекеджийски детайли от пластифицирана ламарина
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="mt-16 bg-slate-900 p-10 sm:p-16 rounded-[3rem] text-white relative overflow-hidden shadow-2xl not-prose">
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#efc802]/5 rounded-full blur-[100px]"></div>
                                    <h3 className="text-2xl sm:text-3xl font-black text-[#efc802] uppercase tracking-widest mb-8 text-center">Защо да не отлагате Вашия ремонт?</h3>
                                    <p className="text-slate-300 mb-10 text-center text-lg leading-relaxed">
                                        Малкият теч днес е разрушена конструкция утре. Влагата прониква в бетонните плочи и води до корозия на арматурата, което застрашава конструктивната цялост на сградата. Нашите екипи са на разположение 24/7 за <strong>аварийни ремонти на покриви</strong> в цяла България. Предлагаме безплатен оглед и изготвяне на оферта до 24 часа за градове като <strong>Благоевград</strong>, <strong>Сливен</strong>, <strong>Перник</strong> и много други.
                                    </p>
                                    <div className="flex flex-wrap justify-center gap-10">
                                        <div className="flex items-center gap-3">
                                            <Award className="w-8 h-8 text-[#efc802]" />
                                            <div className="leading-none">
                                                <span className="block text-xl font-black">15г.</span>
                                                <span className="text-[9px] uppercase font-black opacity-60 tracking-widest">Гаранция</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <ShieldCheck className="w-8 h-8 text-[#efc802]" />
                                            <div className="leading-none">
                                                <span className="block text-xl font-black">100%</span>
                                                <span className="text-[9px] uppercase font-black opacity-60 tracking-widest">Коректност</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <Zap className="w-8 h-8 text-[#efc802]" />
                                            <div className="leading-none">
                                                <span className="block text-xl font-black">24ч.</span>
                                                <span className="text-[9px] uppercase font-black opacity-60 tracking-widest">Реакция</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-16 text-slate-600">
                                    <h4 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-6">Прозрачни Цени за Ремонт на Покриви</h4>
                                    <p>
                                        Ние вярваме, че доверието се гради с честност. Нашите <a href="/ceni" className="text-[#efc802] font-black underline">ЦЕНИ</a> са окончателни и без скрити такси. За всеки обект сключваме легитимен договор, който описва в детайли всеки етап от работата. Независимо дали става въпрос за <strong>ремонт на покрив в Плевен</strong> или <strong>надстройка на таван в Самоков</strong>, Вие ще получите най-доброто съотношение цена-качество на българския пазар.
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
