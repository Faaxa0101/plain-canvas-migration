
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
    description: "Научете повече за историята и екипа на Ирис Билд Инженеринг. Професионален ремонт на покриви в София, Пловдив, Варна, Бургас и страната con над 15 години доказан опит и хиляди обекти.",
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

            {/* Page Header */}
            <div className="pt-24 pb-20 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#efc802]/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-black tracking-widest uppercase text-[#efc802] mb-6">Вашият доверен партньор</span>
                    <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4">
                        Историята на ИРИС БИЛД
                    </h1>
                    <p className="text-slate-400 text-lg font-medium max-w-2xl mx-auto">
                        Повече от 15 години изграждаме доверие и сигурност над главите на хиляди семейства в цяла България. Нашата мисия е качеството без компромис.
                    </p>
                </div>
            </div>

            {/* Comprehensive Mission Section */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter border-l-8 border-[#efc802] pl-6 leading-none">
                                Нашата Мисия: <br /> Еталон за Качество
                            </h2>
                            <div className="prose prose-slate prose-lg text-slate-600 font-medium leading-relaxed max-w-none">
                                <p>
                                    Ирис Билд Инженеринг не е просто строителна компания. Ние сме екип от визионери и професионалисти, които разбират, че покривът е най-важният защитен елемент на всяка сграда. Когато търсите <strong>ремонт на покриви в София</strong> или в който и да е друг град в България, вие търсите спокойствие.
                                </p>
                                <p>
                                    Започнахме преди повече от 15 години като малка семейна фирма. Днес, con над 2100 успешно завършени проекта, ние сме утвърден лидер на пазара. Нашата експертиза обхваща всичко от <Link href="/services/remont-na-pokrivi" className="text-[#efc802] font-black underline">стандартни ремонти con керемиди</Link> до сложна <Link href="/services/hidroizolacia" className="text-[#efc802] font-black underline">хидроизолация на плоски покриви</Link> и изграждане на мащабни <Link href="/services/novi-pokrivi" className="text-[#efc802] font-black underline">нови покривни конструкции</Link>.
                                </p>
                                <p>
                                    Ние вярваме в прозрачността. Ето защо нашите <Link href="/ceni" className="text-[#efc802] font-black underline">цени за ремонт на покриви</Link> са винаги ясни и крайни, без скрити такси или изненадващи разходи в края на проекта. Всеки наш клиент получава писмена гаранция от 15 години, което е доказателство за вярата ни в материалите и труда, който влагаме.
                                </p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="flex items-start gap-4 p-6 bg-slate-50 rounded-3xl border border-slate-100">
                                    <Target className="w-8 h-8 text-[#efc802] shrink-0" />
                                    <div>
                                        <h4 className="font-black text-slate-900 uppercase tracking-tight mb-1">Цел</h4>
                                        <p className="text-slate-500 text-sm font-bold leading-tight">Да бъдем еталон за качество и професионализъм в сектора.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 p-6 bg-slate-50 rounded-3xl border border-slate-100">
                                    <Users className="w-8 h-8 text-[#efc802] shrink-0" />
                                    <div>
                                        <h4 className="font-black text-slate-900 uppercase tracking-tight mb-1">Екип</h4>
                                        <p className="text-slate-500 text-sm font-bold leading-tight">Собствени майстори con над 15г. опит на терен.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute -inset-4 bg-[#efc802]/20 rounded-[3rem] blur-3xl"></div>
                            <img src="https://picsum.photos/seed/za-nas-1/800/1000" alt="Екипът на Ирис Билд в действие" className="relative rounded-[3rem] shadow-2xl border-8 border-white object-cover" />
                            <div className="absolute -bottom-10 -left-10 bg-[#efc802] p-8 rounded-3xl shadow-xl hidden md:block animate-fade-in">
                                <div className="text-4xl font-black text-black">15+</div>
                                <div className="text-[10px] font-black uppercase tracking-widest text-black/70">Години Опит</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values with Internal Linking */}
            <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-[#efc802] font-black tracking-widest text-xs uppercase mb-4 block">Нашите Ценности</span>
                        <h2 className="text-4xl font-black uppercase tracking-tighter mb-6">Какво ни отличава?</h2>
                        <div className="w-20 h-2 bg-[#efc802] mx-auto rounded-full"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                        <div className="space-y-6 group">
                            <div className="w-20 h-20 bg-[#efc802] text-black rounded-3xl flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform">
                                <ShieldCheck className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-black uppercase">Честност</h3>
                            <p className="text-slate-400 font-medium">
                                Ние даваме реални прогнози. Преди да започнем, можете да разгледате нашите <Link href="/galeria" className="text-white underline">реализирани обекти</Link>, за да се уверите в качеството.
                            </p>
                        </div>
                        <div className="space-y-6 group">
                            <div className="w-20 h-20 bg-[#efc802] text-black rounded-3xl flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform">
                                <Zap className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-black uppercase">Отговорност</h3>
                            <p className="text-slate-400 font-medium">
                                Поемаме пълна отговорност за всеки детайл – от първата керемида до последния улук. Работим con собствена техника и транспорт.
                            </p>
                        </div>
                        <div className="space-y-6 group">
                            <div className="w-20 h-20 bg-[#efc802] text-black rounded-3xl flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform">
                                <Award className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-black uppercase">Професионализъм</h3>
                            <p className="text-slate-400 font-medium">
                                Постоянно внедряваме нови технологии. Вижте нашия <Link href="/blog" className="text-white underline">блог con съвети</Link> за най-новите методи в строителството.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* MASSIVE REGIONAL SEO SECTION */}
            <section className="py-24 bg-white relative">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-4xl mx-auto mb-20">
                        <span className="text-[#efc802] font-black tracking-widest text-xs uppercase mb-4 block">Обхват на Услугите</span>
                        <h2 className="text-4xl md:text-6xl font-black text-slate-900 uppercase tracking-tighter mb-8">Ремонт на Покриви в цяла България</h2>
                        <div className="w-20 h-2 bg-[#efc802] mx-auto rounded-full mb-10"></div>
                        <p className="text-slate-600 text-lg font-medium leading-relaxed">
                            Ирис Билд Инженеринг разполага con мобилни екипи, готови да реагират във всяка точка на страната. Ние предлагаме професионален ремонт на покриви con гарантирано качество и безплатен оглед за всички населени места. Без значение дали живеете в голям град или малко село, ние сме на ваше разположение.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {BULGARIAN_CITIES.map((city) => (
                            <div key={city} className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-[#efc802] hover:bg-white transition-all group cursor-default">
                                <MapPin className="w-5 h-5 text-[#efc802] shrink-0" />
                                <span className="text-slate-700 font-black text-sm uppercase tracking-tight group-hover:text-black">
                                    Ремонт на покриви {city}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-20 p-10 bg-slate-900 rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="max-w-2xl">
                            <h3 className="text-2xl md:text-3xl font-black uppercase mb-4 tracking-tighter">Не виждате вашия град?</h3>
                            <p className="text-slate-400 font-medium">Спокойно, ние работим в цяла България! Свържете се con нас за безплатен оглед и оферта, независимо къде се намира вашият имот.</p>
                        </div>
                        <Link href="/kontakti" className="inline-flex items-center gap-3 bg-[#efc802] text-black px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-105 transition-all shadow-xl active:scale-95">
                            Заяви Оглед Тук <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Why Choose Us Redesign */}
            <section className="py-24 bg-slate-50">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter mb-16">Защо да ни се доверите?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { title: "2100+", desc: "Завършени обекта", icon: Building2 },
                            { title: "15г.", desc: "Пълна Гаранция", icon: ShieldCheck },
                            { title: "24/7", desc: "Аварийна Реакция", icon: Zap },
                            { title: "100%", desc: "Доволни Клиенти", icon: Star }
                        ].map((stat, i) => (
                            <div key={i} className="p-10 bg-white rounded-[2.5rem] border border-slate-100 hover:shadow-2xl transition-all group">
                                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:bg-[#efc802] transition-colors">
                                    <stat.icon className="w-6 h-6 text-[#efc802] group-hover:text-black" />
                                </div>
                                <div className="text-5xl font-black text-slate-900 mb-2">{stat.title}</div>
                                <div className="text-xs font-black uppercase tracking-widest text-slate-500">{stat.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-5xl mx-auto bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#efc802]/10 rounded-full blur-[80px] translate-x-1/4 translate-y-1/4"></div>
                        <h3 className="text-3xl md:text-5xl font-black mb-8 uppercase tracking-tighter leading-tight">
                            Готови ли сте за <br />
                            <span className="text-[#efc802]">здрав покрив?</span>
                        </h3>
                        <p className="text-slate-400 text-lg mb-12 font-medium max-w-xl mx-auto">
                            Свържете се con нашия екип още днес за безплатен оглед и професионална консултация във вашия град.
                        </p>
                        <a 
                            href="tel:+359892041499" 
                            className="inline-flex items-center gap-4 bg-[#efc802] text-black px-12 py-6 rounded-2xl font-black text-2xl hover:scale-105 transition-all shadow-xl active:scale-95"
                        >
                            <Phone className="w-8 h-8" />
                            0892 041 499
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
