import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import { 
    ShieldCheck, 
    Zap, 
    UserCheck, 
    Award, 
    Clock, 
    Phone, 
    CheckCircle2,
    Hammer,
    Building2,
    HardHat
} from 'lucide-react';

export const metadata: Metadata = {
    title: "Лидер в ремонт на покриви София и страната - ИРИС БИЛД ИНЖЕНЕРИНГ",
    description: "Научете повече за Ирис Билд Инженеринг - експерти в ремонт на покриви в София, Варна, Бургас и страната. Над 15 години опит и хиляди доволни клиенти.",
    keywords: [
        "ремонт на покриви фирма", 
        "майстори за покриви варна", 
        "ремонт на покриви бургас", 
        "ремонт на покриви пловдив"
    ],
};

export default function Remont() {
    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            {/* Page Header */}
            <div className="pt-32 pb-20 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#ecc805]/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-black tracking-widest uppercase text-[#ecc805] mb-6">Кои сме ние</span>
                    <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4">
                        Експертен Ремонт на Покриви
                    </h1>
                    <p className="text-slate-400 text-lg font-medium max-w-2xl mx-auto">
                        Повече от 15 години извършваме професионален ремонт на покриви в София, Пловдив, Варна, Бургас и страната.
                    </p>
                </div>
            </div>

            {/* Main Content Section */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter border-l-8 border-[#ecc805] pl-6 leading-none">
                                Лидер в Ремонта на <br /> Покриви София
                            </h2>
                            <p className="text-slate-600 text-lg font-medium leading-relaxed">
                                Ние сме специализирана строителна фирма с фокус върху изграждането, ремонта и хидроизолацията на покривни конструкции. Работим в София, Варна, Бургас, Пловдив, Шумен, Благоевград и Враца.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="flex items-start gap-4 p-6 bg-slate-50 rounded-3xl border border-slate-100">
                                    <ShieldCheck className="w-8 h-8 text-[#ecc805] shrink-0" />
                                    <div>
                                        <h4 className="font-black text-slate-900 uppercase tracking-tight mb-1">Сигурност</h4>
                                        <p className="text-slate-500 text-sm font-bold leading-tight">Пълна писмена гаранция за ремонт на покрив.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 p-6 bg-slate-50 rounded-3xl border border-slate-100">
                                    <Zap className="w-8 h-8 text-[#ecc805] shrink-0" />
                                    <div>
                                        <h4 className="font-black text-slate-900 uppercase tracking-tight mb-1">Скорост</h4>
                                        <p className="text-slate-500 text-sm font-bold leading-tight">Експресно изпълнение в цяла България.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="relative group">
                            <div className="absolute -inset-4 bg-[#ecc805]/20 rounded-[3rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div className="relative grid grid-cols-2 gap-4">
                                <img src="/images/remont-pokrivi-a2.jpg" alt="Ремонт на покриви Пловдив" className="rounded-[2.5rem] w-full aspect-square object-cover shadow-2xl border-4 border-white" />
                                <img src="/images/remont-pokrivi-a1.jpg" alt="Ремонт на покриви Варна" className="rounded-[2.5rem] w-full aspect-square object-cover shadow-2xl border-4 border-white mt-12" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#ecc805]/5 rounded-full blur-[100px] -translate-x-1/2 translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
                        <div className="space-y-2">
                            <div className="text-5xl md:text-7xl font-black text-[#ecc805]">15+</div>
                            <div className="text-xs font-black uppercase tracking-[0.2em] opacity-60">Години Опит</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-5xl md:text-7xl font-black text-[#ecc805]">2100+</div>
                            <div className="text-xs font-black uppercase tracking-[0.2em] opacity-60">Обекта</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-5xl md:text-7xl font-black text-[#ecc805]">100%</div>
                            <div className="text-xs font-black uppercase tracking-[0.2em] opacity-60">Доволни Клиенти</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-5xl md:text-7xl font-black text-[#ecc805]">15г.</div>
                            <div className="text-xs font-black uppercase tracking-[0.2em] opacity-60">Гаранция</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us Redesign */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-[#ecc805] font-black tracking-widest text-xs uppercase mb-4 block">Защо да ни се доверите?</span>
                        <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 leading-none tracking-tighter uppercase">Ние сме най-добрите в ремонт на покриви</h2>
                        <div className="w-20 h-2 bg-[#ecc805] mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-2xl transition-all duration-500 group">
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-md mb-8 group-hover:bg-[#ecc805] group-hover:text-black transition-all">
                                <HardHat className="w-8 h-8 text-[#ecc805] group-hover:text-black" />
                            </div>
                            <h3 className="text-xl font-black mb-4 uppercase tracking-tighter">Собствен Екип</h3>
                            <p className="text-slate-500 font-bold leading-relaxed">
                                Не използваме прекупвачи. Всички наши майстори са с дългогодишен професионален стаж в ремонт на покриви.
                            </p>
                        </div>
                        <div className="p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-2xl transition-all duration-500 group">
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-md mb-8 group-hover:bg-[#ecc805] group-hover:text-black transition-all">
                                <Building2 className="w-8 h-8 text-[#ecc805] group-hover:text-black" />
                            </div>
                            <h3 className="text-xl font-black mb-4 uppercase tracking-tighter">Собствена Техника</h3>
                            <p className="text-slate-500 font-bold leading-relaxed">
                                Разполагаме с камиони и скелета, което ни прави независими и по-бързи в София, Варна и Бургас.
                            </p>
                        </div>
                        <div className="p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-2xl transition-all duration-500 group">
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-md mb-8 group-hover:bg-[#ecc805] group-hover:text-black transition-all">
                                <Award className="w-8 h-8 text-[#ecc805] group-hover:text-black" />
                            </div>
                            <h3 className="text-xl font-black mb-4 uppercase tracking-tighter">Най-добри цени</h3>
                            <p className="text-slate-500 font-bold leading-relaxed">
                                Директни цени за ремонт на покриви от изпълнител без излишни оскъпявания.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* High-Conversion CTA Section */}
            <section className="py-24 bg-white border-t border-slate-100">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-4xl mx-auto bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#ecc805]/10 rounded-full blur-[80px] translate-x-1/4 translate-y-1/4"></div>
                        <h3 className="text-3xl md:text-5xl font-black mb-8 uppercase tracking-tighter leading-tight">
                            Доверете се на <br />
                            <span className="text-[#ecc805]">професионалния опит!</span>
                        </h3>
                        <p className="text-slate-400 text-lg mb-12 font-medium max-w-xl mx-auto">
                            Вашият нов покрив е само на едно телефонно обаждане разстояние. Обслужваме София, Варна, Бургас и страната.
                        </p>
                        <a 
                            href="tel:+359892041499" 
                            className="inline-flex items-center gap-4 bg-[#ecc805] text-black px-12 py-6 rounded-2xl font-black text-2xl hover:scale-105 transition-all shadow-xl active:scale-95"
                        >
                            <Phone className="w-8 h-8" />
                            ОБАДЕТЕТЕ НИ СЕ СЕГА!
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
