import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import Link from 'next/link';
import { 
    ShieldCheck, 
    Zap, 
    Building2, 
    Award, 
    HardHat,
    Phone,
    Users,
    Target,
    CheckCircle2,
    MapPin,
    ArrowRight,
    Star
} from 'lucide-react';

export const metadata: Metadata = {
    title: "За Нас - ИРИС БИЛД ИНЖЕНЕРИНГ | Лидер в Ремонт на Покриви в цяла България",
    description: "Научете повече за историята и екипа на Ирис Билд Инженеринг. Професионален ремонт на покриви в София, Пловдив, Варна, Бургас и страната с над 15 години доказан опит и хиляди обекти.",
    keywords: [
        "ремонт на покриви фирма", 
        "майстори за покриви софия", 
        "ремонт на покриви варна за нас", 
        "ремонт на покриви бургас история",
        "ирис билд инженеринг екип",
        "ремонт на покриви пловдив фирма"
    ],
};

const BULGARIAN_CITIES = [
    "София", "Пловдив", "Варна", "Бургас", "Русе", "Стара Загора", "Плевен", "Сливен", 
    "Добрич", "Шумен", "Перник", "Хасково", "Ямбол", "Пазарджик", "Благоевград", 
    "Велико Търново", "Враца", "Габрово", "Видин", "Монтана", "Кюстендил", 
    "Кърджали", "Ловеч", "Силистра", "Разград", "Смолян", "Търговище"
];

export default function AboutUs() {
    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            {/* Page Header - Increased top padding to pt-32 to clear fixed header on all mobile devices */}
            <div className="pt-32 sm:pt-32 pb-12 sm:pb-20 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-[#efc802]/10 rounded-full blur-[80px] sm:blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] sm:text-[10px] font-black tracking-widest uppercase text-[#efc802] mb-6">Вашият доверен партньор</span>
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4 leading-tight">
                        Историята на ИРИС БИЛД
                    </h1>
                    <p className="text-slate-400 text-sm sm:text-lg font-medium max-w-2xl mx-auto">
                        Повече от 15 години изграждаме доверие и сигурност над главите на хиляди семейства в цяла България. Нашата мисия е качеството без компромис.
                    </p>
                </div>
            </div>

            {/* Mission Section */}
            <section className="py-12 sm:py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center">
                        <div className="space-y-6 sm:space-y-8 order-2 lg:order-1">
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
                        <div className="relative order-1 lg:order-2">
                            <div className="absolute -inset-4 bg-[#efc802]/20 rounded-[2rem] sm:rounded-[3rem] blur-2xl sm:blur-3xl"></div>
                            <img src="https://picsum.photos/seed/za-nas-1/800/1000" alt="Екипът на Ирис Билд" className="relative rounded-[2rem] sm:rounded-[3rem] shadow-2xl border-4 sm:border-8 border-white object-cover aspect-[4/5] sm:aspect-auto" />
                            <div className="absolute -bottom-6 -left-6 sm:-bottom-10 sm:-left-10 bg-[#efc802] p-5 sm:p-8 rounded-2xl sm:rounded-3xl shadow-xl animate-fade-in">
                                <div className="text-2xl sm:text-4xl font-black text-black">15+</div>
                                <div className="text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-black/70">Години Опит</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-16 sm:py-24 bg-slate-900 text-white relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-20">
                        <span className="text-[#efc802] font-black tracking-[0.2em] text-[10px] sm:text-xs uppercase mb-4 block">Нашите Ценности</span>
                        <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tighter mb-6">Какво ни отличава?</h2>
                        <div className="w-16 h-1.5 bg-[#efc802] mx-auto rounded-full"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 text-center">
                        <div className="space-y-4 sm:space-y-6 group">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#efc802] text-black rounded-2xl sm:rounded-3xl flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform">
                                <ShieldCheck className="w-8 h-8 sm:w-10 sm:h-10" />
                            </div>
                            <h3 className="text-xl sm:text-2xl font-black uppercase">Честност</h3>
                            <p className="text-slate-400 text-sm sm:text-base font-medium leading-relaxed px-4">
                                Ние даваме реални прогнози. Преди да започнем, разгледайте нашите <Link href="/galeria" className="text-white underline">реализирани обекти</Link>.
                            </p>
                        </div>
                        <div className="space-y-4 sm:space-y-6 group">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#efc802] text-black rounded-2xl sm:rounded-3xl flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform">
                                <Zap className="w-8 h-8 sm:w-10 sm:h-10" />
                            </div>
                            <h3 className="text-xl sm:text-2xl font-black uppercase">Отговорност</h3>
                            <p className="text-slate-400 text-sm sm:text-base font-medium leading-relaxed px-4">
                                Поемаме пълна отговорност за всеки детайл. Работим със собствена техника и транспорт.
                            </p>
                        </div>
                        <div className="space-y-4 sm:space-y-6 group">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#efc802] text-black rounded-2xl sm:rounded-3xl flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform">
                                <Award className="w-8 h-8 sm:w-10 sm:h-10" />
                            </div>
                            <h3 className="text-xl sm:text-2xl font-black uppercase">Професионализъм</h3>
                            <p className="text-slate-400 text-sm sm:text-base font-medium leading-relaxed px-4">
                                Постоянно внедряваме нови технологии. Вижте нашия <Link href="/blog" className="text-white underline">блог със съвети</Link> за нови методи.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Regional Grid */}
            <section className="py-16 sm:py-24 bg-white relative">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-20">
                        <span className="text-[#efc802] font-black tracking-[0.2em] text-[10px] sm:text-xs uppercase mb-4 block">Обхват на Услугите</span>
                        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-900 uppercase tracking-tighter mb-8 leading-tight">Ремонт на Покриви в цяла България</h2>
                        <div className="w-16 h-1.5 bg-[#efc802] mx-auto rounded-full mb-10"></div>
                        <p className="text-slate-600 text-sm sm:text-lg font-medium leading-relaxed">
                            Ирис Билд Инженеринг разполага с мобилни екипи, готови да реагират във всяка точка на страната. Предлагаме професионален ремонт на покриви с гарантирано качество за всички населени места.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                        {BULGARIAN_CITIES.map((city) => (
                            <div key={city} className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-slate-50 rounded-xl sm:rounded-2xl border border-slate-100 hover:border-[#efc802] hover:bg-white transition-all group cursor-default shadow-sm">
                                <MapPin className="w-4 h-4 sm:w-5 h-5 text-[#efc802] shrink-0" />
                                <span className="text-slate-700 font-black text-[10px] sm:text-sm uppercase tracking-tight group-hover:text-black truncate">
                                    {city}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 sm:mt-20 p-6 sm:p-10 bg-slate-900 rounded-[1.5rem] sm:rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="max-w-2xl text-center md:text-left">
                            <h3 className="text-xl sm:text-3xl font-black uppercase mb-4 tracking-tighter">Не виждате вашия град?</h3>
                            <p className="text-slate-400 text-sm sm:text-base font-medium">Спокойно, ние работим в цяла България! Свържете се с нас за безплатен оглед и оферта, независимо къде се намира вашият имот.</p>
                        </div>
                        <Link href="/kontakti" className="w-full md:w-auto inline-flex items-center justify-center gap-3 bg-[#efc802] text-black px-8 py-4 rounded-xl sm:rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-105 transition-all shadow-xl active:scale-95">
                            Заяви Оглед <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Why Stats */}
            <section className="py-16 sm:py-24 bg-slate-50">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter mb-12 sm:mb-16">Защо да ни се доверите?</h2>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
                        {[
                            { title: "2100+", desc: "Обекта", icon: Building2 },
                            { title: "15г.", desc: "Гаранция", icon: ShieldCheck },
                            { title: "24/7", desc: "Реакция", icon: Zap },
                            { title: "100%", desc: "Доволни", icon: Star }
                        ].map((stat, i) => (
                            <div key={i} className="p-6 sm:p-10 bg-white rounded-[1.5rem] sm:rounded-[2.5rem] border border-slate-100 hover:shadow-2xl transition-all group shadow-sm">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-slate-50 rounded-xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:bg-[#efc802] transition-colors">
                                    <stat.icon className="w-5 h-5 sm:w-6 h-6 text-[#efc802] group-hover:text-black" />
                                </div>
                                <div className="text-2xl sm:text-5xl font-black text-slate-900 mb-1 sm:mb-2">{stat.title}</div>
                                <div className="text-[8px] sm:text-xs font-black uppercase tracking-widest text-slate-500">{stat.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer CTA */}
            <section className="py-16 sm:py-24 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-5xl mx-auto bg-slate-900 rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-16 md:p-20 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#efc802]/10 rounded-full blur-[80px] translate-x-1/4 translate-y-1/4"></div>
                        <h3 className="text-2xl sm:text-4xl md:text-5xl font-black mb-6 sm:mb-8 uppercase tracking-tighter leading-tight">
                            Готови ли сте за <br className="hidden sm:block" />
                            <span className="text-[#efc802]">здрав покрив?</span>
                        </h3>
                        <p className="text-slate-400 text-sm sm:text-lg mb-8 sm:mb-12 font-medium max-w-xl mx-auto">
                            Свържете се с нашия екип още днес за безплатен оглед и професионална консултация във вашия град.
                        </p>
                        <a 
                            href="tel:+359892041499" 
                            className="inline-flex items-center justify-center gap-3 sm:gap-4 bg-[#efc802] text-black px-8 py-4 sm:px-12 sm:py-6 rounded-2xl font-black text-lg sm:text-2xl hover:scale-105 transition-all shadow-xl active:scale-95"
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
