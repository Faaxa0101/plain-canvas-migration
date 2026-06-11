
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import type { Metadata } from 'next';
import Link from 'next/link';
import { 
    ShieldCheck, 
    Zap, 
    Building2, 
    Award, 
    HardHat,
    Users,
    Target,
    Globe,
    ArrowRight
} from 'lucide-react';

export const metadata: Metadata = {
    title: "За Нас - ИРИС БИЛД ИНЖЕНЕРИНГ | 15+ Години Опит в Ремонт на Покриви",
    description: "Научете повече за историята и екипа на Ирис Билд Инженеринг. Над 2100 успешно завършени обекта за ремонт на покриви в цяла България с гарантирано качество.",
    keywords: ["ремонт на покриви фирма", "майстори за покриви софия", "ирис билд история", "ремонт на покриви пловдив фирма"],
    alternates: {
        canonical: 'https://pokrivniteremonti.com/za-nas',
    },
    openGraph: {
        title: "За Нас - ИРИС БИЛД ИНЖЕНЕРИНГ | 15+ Години Опит в Ремонт на Покриви",
        description: "Научете повече за историята и екипа на Ирис Билд Инженеринг. Над 2100 успешно завършени обекта за ремонт на покриви в цяла България с гарантирано качество.",
        url: 'https://pokrivniteremonti.com/za-nas',
        siteName: 'Покривни Ремонти | ИРИС БИЛД',
        locale: 'bg_BG',
        type: 'website',
        images: [{ url: 'https://pokrivniteremonti.com/og-image.jpg', width: 1200, height: 630, alt: 'ИРИС БИЛД - Ремонт на покриви' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: "За Нас - ИРИС БИЛД | 15+ Години Опит",
        description: "Над 2100 успешно завършени обекта за ремонт на покриви в цяла България.",
        images: ['https://pokrivniteremonti.com/og-image.jpg'],
    },
};

const MAIN_CITIES = [
    "София", "Пловдив", "Варна", "Бургас", "Русе", "Стара Загора", "Плевен", "Сливен", 
    "Добрич", "Шумен", "Перник", "Хасково", "Ямбол", "Пазарджик", "Благоевград", 
    "Велико Търново", "Враца", "Габрово", "Видин", "Монтана", "Кюстендил", 
    "Кърджали", "Ловеч", "Силистра", "Разград", "Смолян", "Търговище"
];

const SECONDARY_TOWNS = [
    "Дупница", "Казанлък", "Асеновград", "Димитровград", "Сандански", "Самоков", "Лом", 
    "Свищов", "Троян", "Велинград", "Ботевград", "Гоце Делчев", "Пещера", "Карлово", 
    "Свиленград", "Панагюрище", "Чирпан", "Попово", "Раковски", "Радомир", "Първомай", 
    "Берковица", "Раднево", "Поморие", "Провадия", "Нови Пазар", "Червен бряг", 
    "Козлодуй", "Севлиево", "Мездра", "Ихтиман", "Омуртаг", "Симитли", "Септември", 
    "Сопот", "Кричим", "Белослав", "Девня", "Божурище", "Костинброд", "Елин Пелин"
];

export default function AboutUs() {
    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            <div className="pt-28 sm:pt-32 pb-20 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#efc802]/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-black tracking-widest uppercase text-[#efc802] mb-6">Вашият доверен партньор</span>
                    <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4 leading-tight">
                        За ИРИС БИЛД - Лидер в Ремонта на Покриви с 15г. Опит
                    </h1>
                    <p className="text-slate-400 text-sm sm:text-lg font-medium max-w-2xl mx-auto">
                        Повече от 15 години изграждаме доверие и сигурност над главите на хиляди семейства в цяла България. Нашата мисия е качеството без компромис.
                    </p>
                </div>
            </div>

            <section className="py-12 sm:py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center">
                        <div className="space-y-6 sm:space-y-8">
                            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter border-l-4 sm:border-l-8 border-[#efc802] pl-4 sm:pl-6 leading-tight">
                                Нашата Мисия: <br className="hidden sm:block" /> Еталон за Качество
                            </h2>
                            <div className="prose prose-slate prose-sm sm:prose-lg text-slate-600 font-medium leading-relaxed max-w-none">
                                <p>
                                    Ирис Билд Инженеринг не е просто строителна компания. Ние сме екип от визионери и професионалисти, които разбират, че покривът е най-важният защитен елемент на всяка сграда. Когато търсите <strong>ремонт на покриви в София</strong> или в който и да е друг град в България, вие търсите спокойствие.
                                </p>
                                <p>
                                    Започнахме преди повече от 15 години като малка семейна фирма. Днес, с над 2100 успешно завършени проекта, ние сме утвърден лидер на пазара. Нашата експертиза обхваща всичко от <Link href="/services/remont-na-pokrivi" className="text-[#efc802] font-black underline">стандартни ремонти с керемиди</Link> до сложна <Link href="/services/hidroizolacia" className="text-[#efc802] font-black underline">хидроизолация на плоски покриви</Link> и изграждане на мащабни <Link href="/services/novi-pokrivi" className="text-[#efc802] font-black underline">нови покривни конструкции</Link>.
                                </p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                                <div className="flex items-start gap-4 p-5 sm:p-6 bg-slate-50 rounded-2xl sm:rounded-3xl border border-slate-100">
                                    <Target className="w-6 h-6 sm:w-8 sm:h-8 text-[#efc802] shrink-0" />
                                    <div>
                                        <h4 className="font-black text-slate-900 text-sm sm:text-base uppercase tracking-tight mb-1">Цел</h4>
                                        <p className="text-slate-500 text-xs sm:text-sm font-bold leading-tight">Да бъдем еталон за качество и професионализъм в сектора.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 p-5 sm:p-6 bg-slate-50 rounded-2xl sm:rounded-3xl border border-slate-100">
                                    <Users className="w-6 h-6 sm:w-8 sm:h-8 text-[#efc802] shrink-0" />
                                    <div>
                                        <h4 className="font-black text-slate-900 text-sm sm:text-base uppercase tracking-tight mb-1">Екип</h4>
                                        <p className="text-slate-500 text-xs sm:text-sm font-bold leading-tight">Собствени майстори с над 15г. опит на терен.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute -inset-4 bg-[#efc802]/20 rounded-[2rem] sm:rounded-[3rem] blur-2xl sm:blur-3xl"></div>
                            <Image
                                src="https://i.ibb.co/PGLB631G/Gemini-Generated-Image-20mlg420mlg420ml.png"
                                alt="Екипът на Ирис Билд извършва ремонт на покрив"
                                width={600}
                                height={750}
                                className="relative rounded-[2rem] sm:rounded-[3rem] shadow-2xl border-4 sm:border-8 border-white object-cover aspect-[4/5]"
                            />
                            <div className="absolute -bottom-6 -left-6 sm:-bottom-10 sm:-left-10 bg-[#efc802] p-5 sm:p-8 rounded-2xl sm:rounded-3xl shadow-xl animate-fade-in">
                                <div className="text-2xl sm:text-4xl font-black text-black">15+</div>
                                <div className="text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-black/70">Години Опит</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Nationwide Coverage Section - SEO Monster */}
            <section className="py-12 sm:py-24 bg-slate-50 border-t border-slate-100">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 bg-[#efc802]/10 text-[#efc802] px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
                            <Globe className="w-4 h-4" /> Национално покритие
                        </div>
                        <h2 className="text-3xl sm:text-5xl font-black text-slate-900 uppercase tracking-tighter mb-6">
                            Локални услуги в <span className="text-[#efc802]">цяла България</span>
                        </h2>
                        <p className="text-slate-500 font-medium max-w-3xl mx-auto text-sm sm:text-lg leading-relaxed">
                            ИРИС БИЛД ИНЖЕНЕРИНГ разполага с мобилни екипи, готови за реакция във всяка точка на страната. Изберете вашия град за професионален оглед.
                        </p>
                    </div>

                    <div className="bg-white rounded-[3rem] p-8 sm:p-16 shadow-xl border border-slate-100">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                            <div className="lg:col-span-4 space-y-8">
                                <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#efc802]/5 rounded-full blur-3xl"></div>
                                    <h3 className="text-xl font-black uppercase tracking-widest text-[#efc802] mb-6">Топ Дестинации</h3>
                                    <div className="space-y-4">
                                        <Link href="/gradove/ремонт-на-покриви-софия" className="flex items-center justify-between group">
                                            <span className="font-black text-xs uppercase tracking-widest group-hover:text-[#efc802] transition-colors">Ремонт на покриви София</span>
                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </Link>
                                        <Link href="/gradove/ремонт-на-покриви-сливен" className="flex items-center justify-between group">
                                            <span className="font-black text-xs uppercase tracking-widest group-hover:text-[#efc802] transition-colors">Ремонт на покриви Сливен</span>
                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </Link>
                                        <Link href="/gradove/ремонт-на-покриви-пловдив" className="flex items-center justify-between group">
                                            <span className="font-black text-xs uppercase tracking-widest group-hover:text-[#efc802] transition-colors">Ремонт на покриви Пловдив</span>
                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </Link>
                                        <Link href="/gradove/ремонт-на-покриви-варна" className="flex items-center justify-between group">
                                            <span className="font-black text-xs uppercase tracking-widest group-hover:text-[#efc802] transition-colors">Ремонт на покриви Варна</span>
                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </Link>
                                    </div>
                                    <div className="mt-10 pt-8 border-t border-white/10">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-4 text-center">Запитване за оглед</p>
                                        <a href="tel:+359892041499" className="text-xl font-black text-center block hover:text-[#efc802] transition-colors">0892 041 499</a>
                                    </div>
                                </div>
                            </div>

                            <div className="lg:col-span-8">
                                <h4 className="text-lg font-black uppercase tracking-widest text-slate-900 mb-8 border-b-2 border-[#efc802] inline-block">Всички градове:</h4>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4">
                                    {[...MAIN_CITIES, ...SECONDARY_TOWNS].sort((a, b) => a.localeCompare(b, 'bg')).map((city) => (
                                        <Link 
                                            key={city} 
                                            href={`/gradove/ремонт-на-покриви-${city.toLowerCase().replace(/ /g, '-')}`}
                                            className="flex items-center gap-2 text-[10px] sm:text-xs font-black text-slate-600 uppercase tracking-tight hover:text-[#efc802] transition-colors group"
                                        >
                                            <div className="w-1.5 h-1.5 bg-[#efc802] rounded-full shrink-0 group-hover:scale-150 transition-transform"></div> 
                                            <span className="line-clamp-1">Ремонт на покриви {city}</span>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
