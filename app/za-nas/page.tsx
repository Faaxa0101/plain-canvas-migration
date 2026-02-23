
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import { 
    ShieldCheck, 
    Zap, 
    Building2, 
    Award, 
    HardHat,
    Phone,
    Users,
    Target,
    CheckCircle2
} from 'lucide-react';

export const metadata: Metadata = {
    title: "За Нас - ИРИС БИЛД ИНЖЕНЕРИНГ | Лидер в Ремонт на Покриви София и България",
    description: "Научете повече за историята и екипа на Ирис Билд Инженеринг. Професионален ремонт на покриви в София, Пловдив, Варна, Бургас и страната с над 15 години доказан опит.",
    keywords: [
        "ремонт на покриви фирма", 
        "майстори за покриви софия", 
        "фирма за покриви варна", 
        "ремонт на покриви бургас за нас",
        "ирис билд история"
    ],
};

export default function AboutUs() {
    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            {/* Page Header */}
            <div className="pt-32 pb-20 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#efc802]/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-black tracking-widest uppercase text-[#efc802] mb-6">Кои сме ние</span>
                    <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4">
                        ИРИС БИЛД ИНЖЕНЕРИНГ
                    </h1>
                    <p className="text-slate-400 text-lg font-medium max-w-2xl mx-auto">
                        Повече от 15 години изграждаме доверие и сигурност над главите на хиляди семейства в цяла България.
                    </p>
                </div>
            </div>

            {/* Mission & Vision */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter border-l-8 border-[#efc802] pl-6 leading-none">
                                Нашата Мисия: <br /> Качество без компромис
                            </h2>
                            <p className="text-slate-600 text-lg font-medium leading-relaxed">
                                Ирис Билд Инженеринг не е просто строителна фирма. Ние сме екип от специалисти, посветени на мисията да превърнем всеки <strong>ремонт на покрив в София</strong>, Пловдив или Варна в дългосрочна инвестиция за нашите клиенти. Вярваме, че покривът е най-важната част от дома и заслужава професионално отношение.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="flex items-start gap-4 p-6 bg-slate-50 rounded-3xl border border-slate-100">
                                    <Target className="w-8 h-8 text-[#efc802] shrink-0" />
                                    <div>
                                        <h4 className="font-black text-slate-900 uppercase tracking-tight mb-1">Цел</h4>
                                        <p className="text-slate-500 text-sm font-bold leading-tight">Да бъдем еталон за качество в ремонт на покриви.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 p-6 bg-slate-50 rounded-3xl border border-slate-100">
                                    <Users className="w-8 h-8 text-[#efc802] shrink-0" />
                                    <div>
                                        <h4 className="font-black text-slate-900 uppercase tracking-tight mb-1">Екип</h4>
                                        <p className="text-slate-500 text-sm font-bold leading-tight">Професионалисти с дългогодишен стаж на терен.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="relative">
                            <img src="/images/remont-pokrivi-a2.jpg" alt="Майстори за ремонт на покриви" className="rounded-[3rem] shadow-2xl border-8 border-slate-50" />
                            <div className="absolute -bottom-10 -left-10 bg-[#efc802] p-8 rounded-3xl shadow-xl hidden md:block">
                                <div className="text-4xl font-black text-black">15+</div>
                                <div className="text-xs font-black uppercase tracking-widest text-black/70">Години Опит</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-4xl font-black uppercase tracking-tighter mb-6">Нашите Ценности</h2>
                        <div className="w-20 h-2 bg-[#efc802] mx-auto rounded-full"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                        <div className="space-y-4">
                            <div className="w-20 h-20 bg-[#efc802] text-black rounded-3xl flex items-center justify-center mx-auto shadow-lg">
                                <ShieldCheck className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-black uppercase">Честност</h3>
                            <p className="text-slate-400 font-medium">Даваме реални цени и срокове. Без скрити такси и излишни оскъпявания.</p>
                        </div>
                        <div className="space-y-4">
                            <div className="w-20 h-20 bg-[#efc802] text-black rounded-3xl flex items-center justify-center mx-auto shadow-lg">
                                <Zap className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-black uppercase">Отговорност</h3>
                            <p className="text-slate-400 font-medium">Поемаме пълна отговорност за всеки детайл – от първата керемида до последния улук.</p>
                        </div>
                        <div className="space-y-4">
                            <div className="w-20 h-20 bg-[#efc802] text-black rounded-3xl flex items-center justify-center mx-auto shadow-lg">
                                <Award className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-black uppercase">Професионализъм</h3>
                            <p className="text-slate-400 font-medium">Постоянно внедряваме нови технологии в хидроизолацията и изграждането на нови покриви.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Authority & Trust */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter mb-16">Защо да ни се доверите?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { title: "2100+", desc: "Завършени обекта" },
                            { title: "15г.", desc: "Пълна Гаранция" },
                            { title: "24/7", desc: "Аварийна Реакция" },
                            { title: "100%", desc: "Доволни Клиенти" }
                        ].map((stat, i) => (
                            <div key={i} className="p-10 bg-slate-50 rounded-[2.5rem] border border-slate-100 hover:shadow-xl transition-all">
                                <div className="text-5xl font-black text-[#efc802] mb-2">{stat.title}</div>
                                <div className="text-xs font-black uppercase tracking-widest text-slate-500">{stat.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-24 bg-white border-t border-slate-100">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-4xl mx-auto bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#efc802]/10 rounded-full blur-[80px] translate-x-1/4 translate-y-1/4"></div>
                        <h3 className="text-3xl md:text-5xl font-black mb-8 uppercase tracking-tighter leading-tight">
                            Готови ли сте за <br />
                            <span className="text-[#efc802]">здрав покрив?</span>
                        </h3>
                        <p className="text-slate-400 text-lg mb-12 font-medium max-w-xl mx-auto">
                            Свържете се с нашия екип още днес за безплатен оглед и професионална консултация.
                        </p>
                        <a 
                            href="tel:+359892041499" 
                            className="inline-flex items-center gap-4 bg-[#efc802] text-black px-12 py-6 rounded-2xl font-black text-2xl hover:scale-105 transition-all shadow-xl active:scale-95"
                        >
                            <Phone className="w-8 h-8" />
                            ОБАДЕТЕ СЕ СЕГА!
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
